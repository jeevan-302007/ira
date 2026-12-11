import { NextResponse } from "next/server";
import { OtpChannel } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateNumericOtp, hashOtp } from "@/lib/otp";
import { sendOtpEmail } from "@/lib/email";
import { sendOtpSms } from "@/lib/sms";
import { normalizeIndianPhone } from "@/lib/phone";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const requestOtpSchema = z.discriminatedUnion("channel", [
  z.object({
    channel: z.literal("email"),
    identifier: z.string().trim().email("Please enter a valid email address."),
  }),
  z.object({
    channel: z.literal("sms"),
    identifier: z
      .string()
      .trim()
      .min(10, "Please enter a valid 10-digit Indian mobile number.")
      .max(16, "Please enter a valid 10-digit Indian mobile number."),
  }),
]);

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const ipLimit = checkRateLimit(`otp-req-ip:${ip}`, 10, 15 * 60 * 1000);
    if (!ipLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many verification requests. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(ipLimit.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = requestOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            parsed.error.issues[0]?.message ||
            "Please enter a valid email or Indian mobile number.",
        },
        { status: 400 }
      );
    }

    const channel: OtpChannel =
      parsed.data.channel === "email" ? "EMAIL" : "SMS";
    const normalizedIdentifier =
      channel === "EMAIL"
        ? parsed.data.identifier.toLowerCase()
        : normalizeIndianPhone(parsed.data.identifier);

    if (!normalizedIdentifier) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid 10-digit Indian mobile number.",
        },
        { status: 400 }
      );
    }

    const idLimit = checkRateLimit(
      `otp-req-id:${channel}:${normalizedIdentifier}`,
      3,
      15 * 60 * 1000
    );
    if (!idLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many verification requests. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(idLimit.retryAfterSeconds) },
        }
      );
    }

    const otp = generateNumericOtp();
    const codeHash = hashOtp(channel, normalizedIdentifier, otp);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.otpToken.deleteMany({
      where: { identifier: normalizedIdentifier, channel },
    });
    await prisma.otpToken.create({
      data: {
        identifier: normalizedIdentifier,
        channel,
        codeHash,
        expiresAt,
      },
    });

    const delivery =
      channel === "EMAIL"
        ? await sendOtpEmail(normalizedIdentifier, otp)
        : await sendOtpSms(normalizedIdentifier, otp);

    if (!delivery.ok) {
      const notConfigured =
        delivery.reason === "EMAIL_NOT_CONFIGURED" ||
        delivery.reason === "SMS_NOT_CONFIGURED";
      return NextResponse.json(
        {
          success: false,
          error: notConfigured
            ? `${channel === "EMAIL" ? "Email" : "SMS"} sign-in is temporarily unavailable. Please use another sign-in method.`
            : "Unable to send verification code right now. Please try again.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "If your contact details are eligible, a 6-digit verification code has been sent.",
    });
  } catch (err) {
    console.error(
      "OTP request error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process your request right now. Please try again.",
      },
      { status: 503 }
    );
  }
}

import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { OtpChannel } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateNumericOtp, hashOtp, OTP_EXPIRY_MS } from "@/lib/otp";
import { sendOtpEmail } from "@/lib/email";
import { sendOtpSms } from "@/lib/sms";
import { normalizeIndianPhone } from "@/lib/phone";
import { checkRateLimitDb, getClientIp } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { maskIdentifier } from "@/lib/mask";

const ONE_HOUR_MS = 60 * 60 * 1000;
const RESEND_COOLDOWN_MS = 45 * 1000;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const requestOtpSchema = z.discriminatedUnion("channel", [
  z.object({
    channel: z.literal("email"),
    identifier: z.string().trim().email("Please enter a valid email address."),
    turnstileToken: z.string().optional(),
  }),
  z.object({
    channel: z.literal("sms"),
    identifier: z
      .string()
      .trim()
      .min(10, "Please enter a valid 10-digit Indian mobile number.")
      .max(16, "Please enter a valid 10-digit Indian mobile number."),
    turnstileToken: z.string().optional(),
  }),
]);

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);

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

    const turnstile = await verifyTurnstileToken(
      parsed.data.turnstileToken,
      ip
    );
    if (!turnstile.ok) {
      return NextResponse.json(
        {
          success: false,
          error: turnstile.error || "Human verification failed.",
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
          error: "Please enter a valid 10-digit Indian (+91) mobile number.",
        },
        { status: 400 }
      );
    }

    const ipLimit = await checkRateLimitDb(
      `otp-req-ip:${ip}`,
      10,
      ONE_HOUR_MS
    );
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

    const idLimit = await checkRateLimitDb(
      `otp-req-id:${channel}:${normalizedIdentifier}`,
      3,
      ONE_HOUR_MS,
      RESEND_COOLDOWN_MS
    );
    if (!idLimit.allowed) {
      const message =
        idLimit.reason === "COOLDOWN"
          ? `Please wait ${idLimit.retryAfterSeconds} seconds before requesting another code.`
          : "Too many verification requests. Please try again later.";
      return NextResponse.json(
        { success: false, error: message },
        {
          status: 429,
          headers: { "Retry-After": String(idLimit.retryAfterSeconds) },
        }
      );
    }

    if (channel === "SMS") {
      const parsedCap = Number.parseInt(
        process.env.SMS_DAILY_CAP || "100",
        10
      );
      const dailyCap = Number.isFinite(parsedCap) && parsedCap > 0 ? parsedCap : 100;
      const dayKey = new Date().toISOString().slice(0, 10);
      const dailyLimit = await checkRateLimitDb(
        `sms-daily:${dayKey}`,
        dailyCap,
        ONE_DAY_MS
      );
      if (!dailyLimit.allowed) {
        try {
          Sentry.captureMessage("SMS_DAILY_CAP reached", {
            level: "warning",
            tags: { day: dayKey },
          });
        } catch {
          // Ignore Sentry errors if unconfigured
        }
        return NextResponse.json(
          {
            success: false,
            error:
              "SMS verification is temporarily at capacity. Please use Email OTP or Google Sign-In.",
          },
          { status: 429 }
        );
      }
    }

    const otp = generateNumericOtp();
    const codeHash = hashOtp(channel, normalizedIdentifier, otp);
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MS);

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
      console.error(
        `OTP delivery failed for ${channel} ${maskIdentifier(channel, normalizedIdentifier)}: ${delivery.reason}`
      );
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

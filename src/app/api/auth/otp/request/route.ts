import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateNumericOtp, hashOtp } from "@/lib/otp";
import { sendOtpEmail } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const requestOtpSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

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
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const emailLimit = checkRateLimit(`otp-req-id:${email}`, 3, 15 * 60 * 1000);
    if (!emailLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many verification requests. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(emailLimit.retryAfterSeconds) },
        }
      );
    }

    const otp = generateNumericOtp();
    const codeHash = hashOtp(email, otp);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.otpToken.deleteMany({ where: { email } });
    await prisma.otpToken.create({
      data: {
        email,
        codeHash,
        expiresAt,
      },
    });

    const emailResult = await sendOtpEmail(email, otp);
    if (!emailResult.ok) {
      return NextResponse.json(
        {
          success: false,
          error:
            emailResult.reason === "EMAIL_NOT_CONFIGURED"
              ? "Email sign-in is temporarily unavailable. Please use Google Sign-In or contact support."
              : "Unable to send verification code right now. Please try again.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "If your email is eligible, a 6-digit verification code has been sent.",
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

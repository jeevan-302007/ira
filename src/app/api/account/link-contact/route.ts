import { NextResponse } from "next/server";
import { OtpChannel } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { verifyAndConsumeOtp } from "@/lib/otp";
import { normalizeIndianPhone } from "@/lib/phone";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const linkContactSchema = z.discriminatedUnion("channel", [
  z.object({
    channel: z.literal("email"),
    identifier: z.string().trim().email(),
    otp: z.string().trim().regex(/^\d{6}$/),
  }),
  z.object({
    channel: z.literal("sms"),
    identifier: z.string().trim().min(10).max(16),
    otp: z.string().trim().regex(/^\d{6}$/),
  }),
]);

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Authentication required." },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const rate = checkRateLimit(
      `link-contact:${session.user.id}:${ip}`,
      10,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many verification attempts. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = linkContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid verification details." },
        { status: 400 }
      );
    }

    const channel: OtpChannel =
      parsed.data.channel === "email" ? "EMAIL" : "SMS";
    const identifier =
      channel === "EMAIL"
        ? parsed.data.identifier.toLowerCase()
        : normalizeIndianPhone(parsed.data.identifier);

    if (!identifier) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const isValid = await verifyAndConsumeOtp(channel, identifier, parsed.data.otp);
    if (!isValid) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired verification code." },
        { status: 400 }
      );
    }

    const primaryId = session.user.id;

    await prisma.$transaction(async (tx) => {
      const existingOwner =
        channel === "EMAIL"
          ? await tx.customer.findUnique({ where: { email: identifier } })
          : await tx.customer.findUnique({ where: { phone: identifier } });

      if (existingOwner && existingOwner.id !== primaryId) {
        if (existingOwner.role === "ADMIN") {
          throw new Error("ACCOUNT_CONFLICT");
        }
        await tx.order.updateMany({
          where: { customerId: existingOwner.id },
          data: { customerId: primaryId },
        });
        await tx.address.updateMany({
          where: { customerId: existingOwner.id },
          data: { customerId: primaryId },
        });
        await tx.review.updateMany({
          where: { customerId: existingOwner.id },
          data: { customerId: primaryId },
        });
        await tx.account.updateMany({
          where: { customerId: existingOwner.id },
          data: { customerId: primaryId },
        });
        await tx.cartItem.deleteMany({
          where: { customerId: existingOwner.id },
        });
        await tx.customer.delete({ where: { id: existingOwner.id } });
      }

      if (channel === "EMAIL") {
        await tx.customer.update({
          where: { id: primaryId },
          data: { email: identifier, emailVerified: new Date() },
        });
      } else {
        await tx.customer.update({
          where: { id: primaryId },
          data: { phone: identifier, phoneVerified: new Date() },
        });
      }
    });

    return NextResponse.json({
      success: true,
      message:
        channel === "EMAIL"
          ? "Email verified and linked to your account."
          : "Mobile number verified and linked to your account.",
    });
  } catch (err) {
    if (err instanceof Error && err.message === "ACCOUNT_CONFLICT") {
      return NextResponse.json(
        {
          success: false,
          error: "This contact is already associated with a protected account.",
        },
        { status: 409 }
      );
    }
    console.error(
      "Link contact error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      { success: false, error: "Unable to link contact right now." },
      { status: 503 }
    );
  }
}

import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { OtpChannel } from "@prisma/client";
import { prisma } from "@/lib/prisma";

function getOtpSecret(): string {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET or NEXTAUTH_SECRET must be configured.");
  }
  return secret;
}

export function generateNumericOtp(): string {
  return String(randomInt(100000, 1000000));
}

export function hashOtp(
  channel: OtpChannel,
  identifier: string,
  otp: string
): string {
  const normalized = identifier.trim().toLowerCase();
  return createHmac("sha256", getOtpSecret())
    .update(`${channel}:${normalized}:${otp}`)
    .digest("hex");
}

export function verifyOtpHash(
  channel: OtpChannel,
  identifier: string,
  otp: string,
  expectedHash: string
): boolean {
  const actualHash = hashOtp(channel, identifier, otp);
  const actualBuf = Buffer.from(actualHash, "hex");
  const expectedBuf = Buffer.from(expectedHash, "hex");
  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(actualBuf, expectedBuf);
}

export async function verifyAndConsumeOtp(
  channel: OtpChannel,
  identifier: string,
  otp: string
): Promise<boolean> {
  const tokenRecord = await prisma.otpToken.findFirst({
    where: {
      identifier,
      channel,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  });

  if (!tokenRecord || tokenRecord.attempts >= 5) {
    return false;
  }

  const isValid = verifyOtpHash(channel, identifier, otp, tokenRecord.codeHash);
  if (!isValid) {
    await prisma.otpToken.update({
      where: { id: tokenRecord.id },
      data: { attempts: { increment: 1 } },
    });
    return false;
  }

  await prisma.otpToken.deleteMany({
    where: { identifier, channel },
  });

  return true;
}

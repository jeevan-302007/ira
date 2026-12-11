import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import type { OtpChannel } from "@prisma/client";

export const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes
export const OTP_MAX_ATTEMPTS = 5;

export function canRemoveLoginMethod(
  customer: { emailVerified: Date | null; phoneVerified: Date | null },
  methodToRemove: "email" | "phone"
): boolean {
  if (methodToRemove === "email") {
    return Boolean(customer.phoneVerified);
  }
  return Boolean(customer.emailVerified);
}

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

export interface OtpTokenRecord {
  id: string;
  codeHash: string;
  expiresAt: Date;
  attempts: number;
}

export interface OtpTokenStore {
  findLatestActive(
    identifier: string,
    channel: OtpChannel,
    now: Date
  ): Promise<OtpTokenRecord | null>;
  incrementAttempts(id: string): Promise<void>;
  deleteAll(identifier: string, channel: OtpChannel): Promise<void>;
}

export async function verifyAndConsumeOtpWithStore(
  store: OtpTokenStore,
  channel: OtpChannel,
  identifier: string,
  otp: string,
  now = new Date()
): Promise<boolean> {
  const tokenRecord = await store.findLatestActive(identifier, channel, now);

  if (
    !tokenRecord ||
    tokenRecord.expiresAt.getTime() <= now.getTime() ||
    tokenRecord.attempts >= OTP_MAX_ATTEMPTS
  ) {
    return false;
  }

  const isValid = verifyOtpHash(channel, identifier, otp, tokenRecord.codeHash);
  if (!isValid) {
    await store.incrementAttempts(tokenRecord.id);
    return false;
  }

  await store.deleteAll(identifier, channel);
  return true;
}

export async function verifyAndConsumeOtp(
  channel: OtpChannel,
  identifier: string,
  otp: string
): Promise<boolean> {
  const { prisma } = await import("@/lib/prisma");
  const store: OtpTokenStore = {
    findLatestActive(id, ch, now) {
      return prisma.otpToken.findFirst({
        where: { identifier: id, channel: ch, expiresAt: { gt: now } },
        orderBy: { createdAt: "desc" },
        select: { id: true, codeHash: true, expiresAt: true, attempts: true },
      });
    },
    async incrementAttempts(id) {
      await prisma.otpToken.update({
        where: { id },
        data: { attempts: { increment: 1 } },
      });
    },
    async deleteAll(id, ch) {
      await prisma.otpToken.deleteMany({
        where: { identifier: id, channel: ch },
      });
    },
  };

  return verifyAndConsumeOtpWithStore(store, channel, identifier, otp);
}

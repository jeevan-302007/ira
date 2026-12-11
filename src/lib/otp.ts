import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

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

export function hashOtp(email: string, otp: string): string {
  const normalizedEmail = email.trim().toLowerCase();
  return createHmac("sha256", getOtpSecret())
    .update(`${normalizedEmail}:${otp}`)
    .digest("hex");
}

export function verifyOtpHash(
  email: string,
  otp: string,
  expectedHash: string
): boolean {
  const actualHash = hashOtp(email, otp);
  const actualBuf = Buffer.from(actualHash, "hex");
  const expectedBuf = Buffer.from(expectedHash, "hex");
  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(actualBuf, expectedBuf);
}

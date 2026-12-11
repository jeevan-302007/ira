import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function isAuthorizedCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;

  const authHeader = req.headers.get("authorization") || "";
  const expected = `Bearer ${secret}`;

  const actualBuf = Buffer.from(authHeader, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(actualBuf, expectedBuf);
}

export async function GET(req: Request) {
  if (!isAuthorizedCron(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const now = new Date();
    const bucketCutoff = new Date(now.getTime() - 48 * 60 * 60 * 1000);

    const [otpResult, rateLimitResult] = await prisma.$transaction([
      prisma.otpToken.deleteMany({
        where: { expiresAt: { lt: now } },
      }),
      prisma.rateLimitBucket.deleteMany({
        where: { updatedAt: { lt: bucketCutoff } },
      }),
    ]);

    return NextResponse.json({
      success: true,
      deletedOtpTokens: otpResult.count,
      deletedRateLimitBuckets: rateLimitResult.count,
    });
  } catch (err) {
    console.error(
      "Auth cleanup cron error:",
      err instanceof Error ? err.message : "Database error"
    );
    return NextResponse.json(
      { success: false, error: "Cleanup failed." },
      { status: 500 }
    );
  }
}

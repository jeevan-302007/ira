import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { normalizeIndianPhone } from "../src/lib/phone.ts";
import {
  generateNumericOtp,
  hashOtp,
  verifyOtpHash,
  verifyAndConsumeOtpWithStore,
  OTP_EXPIRY_MS,
  OTP_MAX_ATTEMPTS,
  type OtpTokenStore,
  type OtpTokenRecord,
} from "../src/lib/otp.ts";
import { maskPhone, maskEmail } from "../src/lib/mask.ts";
import { verifyTurnstileToken } from "../src/lib/turnstile.ts";
import { getClientIp } from "../src/lib/client-ip.ts";

process.env.NEXTAUTH_SECRET = "test-secret-for-unit-tests-only-32chars";

describe("normalizeIndianPhone", () => {
  it("normalizes valid Indian mobile numbers to +91XXXXXXXXXX", () => {
    assert.equal(normalizeIndianPhone("9876543210"), "+919876543210");
    assert.equal(normalizeIndianPhone("09876543210"), "+919876543210");
    assert.equal(normalizeIndianPhone("919876543210"), "+919876543210");
    assert.equal(normalizeIndianPhone("+919876543210"), "+919876543210");
    assert.equal(normalizeIndianPhone("+91 98765-43210"), "+919876543210");
    assert.equal(normalizeIndianPhone(" (91) 98765 43210 "), "+919876543210");
  });

  it("rejects non-Indian, malformed, or invalid-prefix numbers", () => {
    assert.equal(normalizeIndianPhone("+14155551234"), null);
    assert.equal(normalizeIndianPhone("+447911123456"), null);
    assert.equal(normalizeIndianPhone("5876543210"), null);
    assert.equal(normalizeIndianPhone("1234567890"), null);
    assert.equal(normalizeIndianPhone("987654321"), null);
    assert.equal(normalizeIndianPhone("98765432101"), null);
    assert.equal(normalizeIndianPhone("not-a-phone"), null);
    assert.equal(normalizeIndianPhone(""), null);
  });
});

describe("OTP generation, hashing, expiry, single-use, and lockout", () => {
  it("generates a 6-digit numeric OTP and verifies matching hash", () => {
    const otp = generateNumericOtp();
    assert.match(otp, /^\d{6}$/);
    const hash = hashOtp("SMS", "+919876543210", otp);
    assert.equal(verifyOtpHash("SMS", "+919876543210", otp, hash), true);
    assert.equal(verifyOtpHash("SMS", "+919876543210", "000000", hash), false);
    assert.equal(verifyOtpHash("EMAIL", "+919876543210", otp, hash), false);
  });

  it("consumes token on success so it is single-use", async () => {
    const now = new Date(1_700_000_000_000);
    const otp = "482910";
    let record: OtpTokenRecord | null = {
      id: "tok_1",
      codeHash: hashOtp("EMAIL", "user@example.com", otp),
      expiresAt: new Date(now.getTime() + OTP_EXPIRY_MS),
      attempts: 0,
    };

    const store: OtpTokenStore = {
      async findLatestActive() {
        return record;
      },
      async incrementAttempts() {
        if (record) record.attempts += 1;
      },
      async deleteAll() {
        record = null;
      },
    };

    const firstTry = await verifyAndConsumeOtpWithStore(
      store,
      "EMAIL",
      "user@example.com",
      otp,
      now
    );
    assert.equal(firstTry, true);
    assert.equal(record, null);

    const replayTry = await verifyAndConsumeOtpWithStore(
      store,
      "EMAIL",
      "user@example.com",
      otp,
      now
    );
    assert.equal(replayTry, false);
  });

  it("rejects expired OTPs", async () => {
    const now = new Date(1_700_000_000_000);
    const otp = "123456";
    const record: OtpTokenRecord = {
      id: "tok_exp",
      codeHash: hashOtp("SMS", "+919876543210", otp),
      expiresAt: new Date(now.getTime() - 1000),
      attempts: 0,
    };

    const store: OtpTokenStore = {
      async findLatestActive() {
        return record;
      },
      async incrementAttempts() {
        record.attempts += 1;
      },
      async deleteAll() {},
    };

    const ok = await verifyAndConsumeOtpWithStore(
      store,
      "SMS",
      "+919876543210",
      otp,
      now
    );
    assert.equal(ok, false);
    assert.equal(record.attempts, 0);
  });

  it("increments attempts on wrong OTP and locks out after 5 attempts", async () => {
    const now = new Date(1_700_000_000_000);
    const correctOtp = "654321";
    const record: OtpTokenRecord = {
      id: "tok_lock",
      codeHash: hashOtp("SMS", "+919876543210", correctOtp),
      expiresAt: new Date(now.getTime() + OTP_EXPIRY_MS),
      attempts: 0,
    };

    const store: OtpTokenStore = {
      async findLatestActive() {
        return record;
      },
      async incrementAttempts() {
        record.attempts += 1;
      },
      async deleteAll() {},
    };

    for (let i = 0; i < OTP_MAX_ATTEMPTS; i++) {
      const ok = await verifyAndConsumeOtpWithStore(
        store,
        "SMS",
        "+919876543210",
        "000000",
        now
      );
      assert.equal(ok, false);
    }

    assert.equal(record.attempts, OTP_MAX_ATTEMPTS);

    // Even the correct OTP is now rejected due to 5-attempt lockout
    const lockedOut = await verifyAndConsumeOtpWithStore(
      store,
      "SMS",
      "+919876543210",
      correctOtp,
      now
    );
    assert.equal(lockedOut, false);
  });
});

describe("maskPhone and maskEmail", () => {
  it("masks phone numbers and emails", () => {
    assert.equal(maskPhone("+919876543210"), "+91******3210");
    assert.equal(maskEmail("ananya@example.com"), "a***@example.com");
  });
});

describe("verifyTurnstileToken fail-closed behavior", () => {
  it("fails closed in production when TURNSTILE_SECRET_KEY is missing, skips in dev", async () => {
    const prevEnv = process.env.NODE_ENV;
    const prevSecret = process.env.TURNSTILE_SECRET_KEY;
    delete process.env.TURNSTILE_SECRET_KEY;

    try {
      (process.env as Record<string, string | undefined>).NODE_ENV = "production";
      const prodRes = await verifyTurnstileToken(undefined, "1.2.3.4");
      assert.equal(prodRes.ok, false);

      (process.env as Record<string, string | undefined>).NODE_ENV = "development";
      const devRes = await verifyTurnstileToken(undefined, "1.2.3.4");
      assert.equal(devRes.ok, true);
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = prevEnv;
      if (prevSecret !== undefined) process.env.TURNSTILE_SECRET_KEY = prevSecret;
    }
  });
});

describe("getClientIp trusted header precedence", () => {
  it("prefers x-vercel-forwarded-for and ignores spoofed x-forwarded-for on Vercel", () => {
    const prevVercel = process.env.VERCEL;
    process.env.VERCEL = "1";
    try {
      const req1 = new Request("https://irsilver.com/api/auth/otp/request", {
        headers: {
          "x-forwarded-for": "9.9.9.9",
          "x-vercel-forwarded-for": "203.0.113.10, 10.0.0.1",
          "x-real-ip": "203.0.113.11",
        },
      });
      assert.equal(getClientIp(req1), "203.0.113.10");

      const req2 = new Request("https://irsilver.com/api/auth/otp/request", {
        headers: {
          "x-forwarded-for": "9.9.9.9",
        },
      });
      assert.equal(getClientIp(req2), "unknown");
    } finally {
      if (prevVercel === undefined) delete process.env.VERCEL;
      else process.env.VERCEL = prevVercel;
    }
  });
});

import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { OtpChannel } from "@prisma/client";
import { z } from "zod";
import { authConfig } from "@/auth.config";
import { prisma } from "@/lib/prisma";
import { verifyAndConsumeOtp } from "@/lib/otp";
import { normalizeIndianPhone } from "@/lib/phone";
import { checkRateLimitDb } from "@/lib/rate-limit";

const emailOtpSchema = z.object({
  email: z.string().trim().email(),
  otp: z.string().trim().regex(/^\d{6}$/),
});

const phoneOtpSchema = z.object({
  phone: z.string().trim().min(10).max(16),
  otp: z.string().trim().regex(/^\d{6}$/),
});

async function authorizeWithOtp(
  channel: OtpChannel,
  identifier: string,
  otp: string
) {
  const rate = await checkRateLimitDb(
    `otp-verify:${channel}:${identifier}`,
    10,
    60 * 60 * 1000
  );
  if (!rate.allowed) {
    return null;
  }

  try {
    const isValid = await verifyAndConsumeOtp(channel, identifier, otp);
    if (!isValid) {
      return null;
    }

    const customer =
      channel === "EMAIL"
        ? await prisma.customer.upsert({
            where: { email: identifier },
            update: { emailVerified: new Date() },
            create: {
              email: identifier,
              emailVerified: new Date(),
              role: "CUSTOMER",
            },
          })
        : await prisma.customer.upsert({
            where: { phone: identifier },
            update: { phoneVerified: new Date() },
            create: {
              phone: identifier,
              phoneVerified: new Date(),
              role: "CUSTOMER",
            },
          });

    return {
      id: customer.id,
      email: customer.email,
      name: customer.name,
      image: customer.image,
      phone: customer.phone,
      role: customer.role,
    };
  } catch (err) {
    console.error(
      "OTP authorize error:",
      err instanceof Error ? err.message : "Database error"
    );
    return null;
  }
}

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

const providers: NextAuthConfig["providers"] = [
  ...(googleClientId && googleClientSecret
    ? [
        Google({
          clientId: googleClientId,
          clientSecret: googleClientSecret,
        }),
      ]
    : []),
  Credentials({
    id: "email-otp",
    name: "Email OTP",
    credentials: {
      email: { label: "Email", type: "email" },
      otp: { label: "Verification Code", type: "text" },
    },
    async authorize(credentials) {
      const parsed = emailOtpSchema.safeParse(credentials);
      if (!parsed.success) return null;
      return authorizeWithOtp(
        "EMAIL",
        parsed.data.email.toLowerCase(),
        parsed.data.otp
      );
    },
  }),
  Credentials({
    id: "phone-otp",
    name: "Phone OTP",
    credentials: {
      phone: { label: "Mobile Number", type: "tel" },
      otp: { label: "Verification Code", type: "text" },
    },
    async authorize(credentials) {
      const parsed = phoneOtpSchema.safeParse(credentials);
      if (!parsed.success) return null;
      const phone = normalizeIndianPhone(parsed.data.phone);
      if (!phone) return null;
      return authorizeWithOtp("SMS", phone, parsed.data.otp);
    },
  }),
];

export const isGoogleAuthEnabled = Boolean(googleClientId && googleClientSecret);

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers,
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        if (!user.email) {
          return "/account?error=OAuthEmailMissing";
        }
        try {
          const email = user.email.toLowerCase();
          const customer = await prisma.customer.upsert({
            where: { email },
            update: {
              name: user.name ?? undefined,
              image: user.image ?? undefined,
              emailVerified: new Date(),
            },
            create: {
              email,
              name: user.name ?? null,
              image: user.image ?? null,
              emailVerified: new Date(),
              role: "CUSTOMER",
            },
          });
          user.id = customer.id;
          user.role = customer.role;
          user.phone = customer.phone;
          return true;
        } catch (err) {
          console.error(
            "Google sign-in persistence error:",
            err instanceof Error ? err.message : "Database error"
          );
          return "/account?error=ServiceUnavailable";
        }
      }
      return true;
    },
  },
});

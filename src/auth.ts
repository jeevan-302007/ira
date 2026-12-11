import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { authConfig } from "@/auth.config";
import { prisma } from "@/lib/prisma";
import { verifyOtpHash } from "@/lib/otp";
import { checkRateLimit } from "@/lib/rate-limit";

const otpCredentialsSchema = z.object({
  email: z.string().trim().email(),
  otp: z.string().trim().regex(/^\d{6}$/),
});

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
      const parsed = otpCredentialsSchema.safeParse(credentials);
      if (!parsed.success) {
        return null;
      }

      const email = parsed.data.email.toLowerCase();
      const otp = parsed.data.otp;

      const rate = checkRateLimit(`otp-verify:${email}`, 10, 15 * 60 * 1000);
      if (!rate.allowed) {
        return null;
      }

      try {
        const tokenRecord = await prisma.otpToken.findFirst({
          where: {
            email,
            expiresAt: { gt: new Date() },
          },
          orderBy: { createdAt: "desc" },
        });

        if (!tokenRecord || tokenRecord.attempts >= 5) {
          return null;
        }

        const isValid = verifyOtpHash(email, otp, tokenRecord.codeHash);
        if (!isValid) {
          await prisma.otpToken.update({
            where: { id: tokenRecord.id },
            data: { attempts: { increment: 1 } },
          });
          return null;
        }

        await prisma.otpToken.deleteMany({ where: { email } });

        const customer = await prisma.customer.upsert({
          where: { email },
          update: { emailVerified: new Date() },
          create: {
            email,
            emailVerified: new Date(),
            role: "CUSTOMER",
          },
        });

        return {
          id: customer.id,
          email: customer.email,
          name: customer.name,
          image: customer.image,
          role: customer.role,
        };
      } catch (err) {
        console.error(
          "OTP authorize error:",
          err instanceof Error ? err.message : "Database error"
        );
        return null;
      }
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

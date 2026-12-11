import type { NextAuthConfig } from "next-auth";

const isProd = process.env.NODE_ENV === "production";

export function isSafeRedirectPath(target: string | null | undefined): boolean {
  if (!target) return false;
  return target.startsWith("/") && !target.startsWith("//") && !target.startsWith("/\\");
}

export const authConfig: NextAuthConfig = {
  trustHost: true,
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  cookies: {
    sessionToken: {
      name: isProd ? "__Secure-authjs.session-token" : "authjs.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: isProd,
      },
    },
  },
  pages: {
    signIn: "/account",
    error: "/account",
  },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? "CUSTOMER";
        token.phone = user.phone ?? null;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        if (typeof token.id === "string") {
          session.user.id = token.id;
        } else if (typeof token.sub === "string") {
          session.user.id = token.sub;
        }
        session.user.role =
          token.role === "ADMIN" ? "ADMIN" : "CUSTOMER";
        session.user.phone =
          typeof token.phone === "string" ? token.phone : null;
      }
      return session;
    },
    redirect({ url, baseUrl }) {
      if (isSafeRedirectPath(url)) {
        return `${baseUrl}${url}`;
      }
      try {
        const parsed = new URL(url);
        const allowedOrigins = new Set<string>([new URL(baseUrl).origin]);
        if (process.env.NEXTAUTH_URL) {
          allowedOrigins.add(new URL(process.env.NEXTAUTH_URL).origin);
        }
        if (process.env.NEXT_PUBLIC_SITE_URL) {
          allowedOrigins.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).origin);
        }
        if (allowedOrigins.has(parsed.origin)) {
          return url;
        }
      } catch {
        // Ignore invalid URL and fall back to baseUrl
      }
      return baseUrl;
    },
  },
};

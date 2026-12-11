import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig, isSafeRedirectPath } from "@/auth.config";

const { auth } = NextAuth(authConfig);

const PROTECTED_PAGE_PREFIXES = [
  "/account/orders",
  "/account/addresses",
  "/orders",
  "/checkout",
  "/admin",
];

const PROTECTED_API_PREFIXES = [
  "/api/checkout",
  "/api/account",
  "/api/orders",
  "/api/admin",
];

export default auth((req) => {
  const { pathname, search } = req.nextUrl;
  const session = req.auth;

  const isAdminPage =
    pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminApi =
    pathname === "/api/admin" || pathname.startsWith("/api/admin/");

  const isProtectedApi = PROTECTED_API_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isProtectedApi) {
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Authentication required." },
        { status: 401 }
      );
    }
    if (isAdminApi && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Forbidden." },
        { status: 403 }
      );
    }
    return NextResponse.next();
  }

  const isProtectedPage = PROTECTED_PAGE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isProtectedPage) {
    if (!session?.user?.id) {
      const signInUrl = new URL("/account", req.nextUrl.origin);
      const target = `${pathname}${search}`;
      if (isSafeRedirectPath(target)) {
        signInUrl.searchParams.set("callbackUrl", target);
      }
      return NextResponse.redirect(signInUrl);
    }
    if (isAdminPage && session.user.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/account", req.nextUrl.origin));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/account/orders/:path*",
    "/account/addresses/:path*",
    "/orders/:path*",
    "/checkout/:path*",
    "/admin/:path*",
    "/api/checkout/:path*",
    "/api/account/:path*",
    "/api/orders/:path*",
    "/api/admin/:path*",
  ],
};

import React from "react";
import { auth, isGoogleAuthEnabled } from "@/auth";
import { isSafeRedirectPath } from "@/auth.config";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AuthPanel } from "@/components/auth/AuthPanel";

interface AccountPageProps {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}

export default async function AccountPage({ searchParams }: AccountPageProps) {
  const [session, params] = await Promise.all([auth(), searchParams]);
  const callbackUrl = isSafeRedirectPath(params.callbackUrl)
    ? (params.callbackUrl as string)
    : "/account";

  let user: {
    id: string;
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    role: "CUSTOMER" | "ADMIN";
  } | null = null;

  if (session?.user?.id) {
    try {
      const customer = await prisma.customer.findUnique({
        where: { id: session.user.id },
        select: { id: true, name: true, email: true, phone: true, role: true },
      });
      user = customer ?? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        phone: session.user.phone,
        role: session.user.role,
      };
    } catch {
      user = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        phone: session.user.phone,
        role: session.user.role,
      };
    }
  }

  const turnstileSiteKey =
    process.env.TURNSTILE_SITE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
    "";

  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "My Account" }]} className="mb-6" />
        <AuthPanel
          user={user}
          googleEnabled={isGoogleAuthEnabled}
          turnstileSiteKey={turnstileSiteKey}
          callbackUrl={callbackUrl}
          initialError={params.error}
        />
      </Container>
    </div>
  );
}

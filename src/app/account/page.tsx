import React from "react";
import { auth, isGoogleAuthEnabled } from "@/auth";
import { isSafeRedirectPath } from "@/auth.config";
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

  const user = session?.user?.id
    ? {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
      }
    : null;

  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "My Account" }]} className="mb-6" />
        <AuthPanel
          user={user}
          googleEnabled={isGoogleAuthEnabled}
          callbackUrl={callbackUrl}
          initialError={params.error}
        />
      </Container>
    </div>
  );
}

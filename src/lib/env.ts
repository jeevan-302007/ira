const DEFAULT_SITE_URL = "https://irsilver.com";

const REQUIRED_PRODUCTION_ENV = [
  "DATABASE_URL",
  "NEXTAUTH_SECRET",
  "NEXTAUTH_URL",
  "TURNSTILE_SECRET_KEY",
  "CRON_SECRET",
] as const;

function isPlaceholder(value: string): boolean {
  return /(?:your[-_ ]?|example[-_ ]?|placeholder[-_ ]?|change[-_ ]?me)/i.test(
    value
  );
}

function isLocalUrl(url: URL): boolean {
  return url.hostname === "localhost" || url.hostname === "127.0.0.1";
}

function isValidUrl(value: string, protocols: string[]): boolean {
  try {
    const url = new URL(value);
    return protocols.includes(url.protocol) && !isLocalUrl(url);
  } catch {
    return false;
  }
}

function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

/**
 * Validates runtime-only production configuration. It deliberately does
 * nothing during `next build`, when Vercel has not started a server yet.
 */
export function assertProductionRuntimeEnv(): void {
  if (process.env.NODE_ENV !== "production" || isProductionBuild()) {
    return;
  }

  const invalid = REQUIRED_PRODUCTION_ENV.flatMap((name) => {
    const value = process.env[name]?.trim();
    if (!value) return `${name} (missing)`;
    if (isPlaceholder(value)) return `${name} (placeholder)`;
    if (name === "DATABASE_URL" && !isValidUrl(value, ["postgres:", "postgresql:"])) {
      return `${name} (must be a non-local PostgreSQL URL)`;
    }
    if (name === "NEXTAUTH_URL" && !isValidUrl(value, ["https:"])) {
      return `${name} (must be a non-local HTTPS URL)`;
    }
    return [];
  });

  if (invalid.length > 0) {
    throw new Error(
      `Invalid production environment variables: ${invalid.join(", ")}.`
    );
  }
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return DEFAULT_SITE_URL;

  if (
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL === "1" &&
    (isPlaceholder(configured) || !isValidUrl(configured, ["https:"]))
  ) {
    throw new Error(
      "Invalid production environment variable: NEXT_PUBLIC_SITE_URL must be a non-local HTTPS URL."
    );
  }

  return configured;
}

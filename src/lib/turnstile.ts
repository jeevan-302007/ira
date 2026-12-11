/**
 * Server-side Cloudflare Turnstile verification.
 * Required whenever TURNSTILE_SECRET_KEY is configured.
 */

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        error: "Verification challenge is not configured.",
      };
    }
    return { ok: true };
  }

  if (!token || !token.trim()) {
    return {
      ok: false,
      error: "Please complete the human verification check.",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const form = new URLSearchParams({
      secret,
      response: token.trim(),
    });
    if (remoteIp && remoteIp !== "unknown") {
      form.set("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      return { ok: false, error: "Verification check failed. Please retry." };
    }

    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { ok: false, error: "Human verification failed. Please retry." };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Verification check timed out. Please retry." };
  } finally {
    clearTimeout(timeout);
  }
}

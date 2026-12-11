/**
 * Server-only email delivery helper for OTP and transactional messages.
 * Supports Resend HTTP API (RESEND_API_KEY) with timeout protection.
 */

export interface SendEmailResult {
  ok: boolean;
  reason?: "EMAIL_NOT_CONFIGURED" | "DELIVERY_FAILED";
}

export async function sendOtpEmail(
  to: string,
  otp: string
): Promise<SendEmailResult> {
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "noreply@irsilver.com";

  if (!resendKey) {
    return { ok: false, reason: "EMAIL_NOT_CONFIGURED" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "Your Ira Silver Sign-In Code",
        text: `Your Ira Silver verification code is ${otp}. It expires in 10 minutes. Do not share this code with anyone.`,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      console.error("Email delivery failed with status:", res.status);
      return { ok: false, reason: "DELIVERY_FAILED" };
    }

    return { ok: true };
  } catch (err) {
    console.error(
      "Email delivery error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return { ok: false, reason: "DELIVERY_FAILED" };
  } finally {
    clearTimeout(timeout);
  }
}

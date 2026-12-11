import { maskPhone } from "@/lib/mask";

/**
 * Server-only SMS delivery helper for Indian mobile OTPs.
 * Supports Twilio or MSG91 with timeout protection.
 * In non-production mode without SMS keys, logs the OTP to console with a masked phone.
 */

export interface SendSmsResult {
  ok: boolean;
  reason?: "SMS_NOT_CONFIGURED" | "DELIVERY_FAILED";
}

export async function sendOtpSms(
  phoneE164: string,
  otp: string
): Promise<SendSmsResult> {
  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_FROM_NUMBER?.trim();

  const msg91Key = process.env.MSG91_AUTH_KEY?.trim();
  const msg91TemplateId = process.env.MSG91_TEMPLATE_ID?.trim();

  if (twilioSid && twilioToken && twilioFrom) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const body = new URLSearchParams({
        To: phoneE164,
        From: twilioFrom,
        Body: `Your Ira Silver verification code is ${otp}. Valid for 5 minutes. Do not share it with anyone.`,
      });
      const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: body.toString(),
          signal: controller.signal,
        }
      );
      if (!res.ok) {
        console.error("Twilio SMS failed with status:", res.status);
        return { ok: false, reason: "DELIVERY_FAILED" };
      }
      return { ok: true };
    } catch (err) {
      console.error(
        "Twilio SMS error:",
        err instanceof Error ? err.message : "Unknown error"
      );
      return { ok: false, reason: "DELIVERY_FAILED" };
    } finally {
      clearTimeout(timeout);
    }
  }

  if (msg91Key && msg91TemplateId) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const mobileDigits = phoneE164.replace(/^\+/, "");
      const res = await fetch("https://control.msg91.com/api/v5/otp", {
        method: "POST",
        headers: {
          authkey: msg91Key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          template_id: msg91TemplateId,
          mobile: mobileDigits,
          otp,
        }),
        signal: controller.signal,
      });
      if (!res.ok) {
        console.error("MSG91 SMS failed with status:", res.status);
        return { ok: false, reason: "DELIVERY_FAILED" };
      }
      return { ok: true };
    } catch (err) {
      console.error(
        "MSG91 SMS error:",
        err instanceof Error ? err.message : "Unknown error"
      );
      return { ok: false, reason: "DELIVERY_FAILED" };
    } finally {
      clearTimeout(timeout);
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info(`[DEV OTP] SMS ${maskPhone(phoneE164)} -> ${otp}`);
    return { ok: true };
  }

  return { ok: false, reason: "SMS_NOT_CONFIGURED" };
}

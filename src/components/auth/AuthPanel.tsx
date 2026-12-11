"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

interface AuthPanelProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    role: "CUSTOMER" | "ADMIN";
  } | null;
  googleEnabled: boolean;
  turnstileSiteKey?: string;
  callbackUrl: string;
  initialError?: string;
}

type OtpChannel = "sms" | "email";

function mapAuthError(code?: string): string {
  if (!code) return "";
  switch (code) {
    case "CredentialsSignin":
      return "Invalid or expired verification code. Please check the 6-digit code or request a new one.";
    case "Verification":
      return "This sign-in link or code has expired. Please request a new verification code.";
    case "OAuthAccountNotLinked":
      return "An account with this email already exists. Please sign in using your original method.";
    case "OAuthSignin":
    case "OAuthCallbackError":
      return "Google sign-in could not be completed. Please try again or use Mobile/Email OTP.";
    case "AccessDenied":
      return "Sign-in was cancelled or denied.";
    case "ServiceUnavailable":
      return "Sign-in service is temporarily unavailable. Please try again in a moment.";
    default:
      return "Sign-in could not be completed. Please try again.";
  }
}

export function AuthPanel({
  user,
  googleEnabled,
  turnstileSiteKey,
  callbackUrl,
  initialError,
}: AuthPanelProps) {
  const router = useRouter();
  const [channel, setChannel] = useState<OtpChannel>("sms");
  const [step, setStep] = useState<"identifier" | "otp">("identifier");
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | undefined>(undefined);
  const [error, setError] = useState(() => mapAuthError(initialError));
  const [info, setInfo] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Account linking state (when signed in and missing email or phone)
  const [linkChannel, setLinkChannel] = useState<OtpChannel | null>(null);
  const [linkStep, setLinkStep] = useState<"identifier" | "otp">("identifier");
  const [linkIdentifier, setLinkIdentifier] = useState("");
  const [linkOtp, setLinkOtp] = useState("");
  const [linkError, setLinkError] = useState("");
  const [linkInfo, setLinkInfo] = useState("");
  const [isLinking, setIsLinking] = useState(false);

  useEffect(() => {
    if (
      !turnstileSiteKey ||
      !turnstileLoaded ||
      !turnstileContainerRef.current ||
      !window.turnstile ||
      turnstileWidgetIdRef.current !== undefined
    ) {
      return;
    }
    turnstileWidgetIdRef.current = window.turnstile.render(
      turnstileContainerRef.current,
      {
        sitekey: turnstileSiteKey,
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      }
    );
  }, [turnstileSiteKey, turnstileLoaded]);

  const validateIdentifier = (ch: OtpChannel, value: string): string | null => {
    const trimmed = value.trim();
    if (ch === "email") {
      if (!trimmed || !/\S+@\S+\.\S+/.test(trimmed)) {
        return "Please enter a valid email address.";
      }
      return null;
    }
    const digits = trimmed.replace(/[\s\-()]/g, "");
    if (!/^(\+?91|0)?[6-9]\d{9}$/.test(digits)) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }
    return null;
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const validationError = validateIdentifier(channel, identifier);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSendingOtp(true);
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          identifier: identifier.trim(),
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = await res.json().catch(() => null);

      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
        setTurnstileToken("");
      }

      if (!res.ok || !data?.success) {
        setError(
          data?.error || "Unable to send verification code. Please try again."
        );
        return;
      }

      setStep("otp");
      setInfo(
        data.message ||
          "If your contact details are eligible, a 6-digit verification code has been sent."
      );
    } catch {
      setError("Network error while sending code. Please try again.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const trimmedOtp = otp.trim();
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const providerId = channel === "email" ? "email-otp" : "phone-otp";
      const payload =
        channel === "email"
          ? { email: identifier.trim().toLowerCase(), otp: trimmedOtp }
          : { phone: identifier.trim(), otp: trimmedOtp };

      const result = await signIn(providerId, {
        ...payload,
        redirect: false,
        callbackUrl,
      });

      if (!result || result.error) {
        setError(
          "Invalid or expired verification code. Please check the code or request a new one."
        );
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Unable to verify code right now. Please try again.");
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setIsGoogleLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch {
      setError("Unable to start Google sign-in. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut({ callbackUrl: "/account" });
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleSendLinkOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkChannel) return;
    setLinkError("");
    setLinkInfo("");

    const validationError = validateIdentifier(linkChannel, linkIdentifier);
    if (validationError) {
      setLinkError(validationError);
      return;
    }

    setIsLinking(true);
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: linkChannel,
          identifier: linkIdentifier.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        setLinkError(data?.error || "Unable to send verification code.");
        return;
      }
      setLinkStep("otp");
      setLinkInfo("Verification code sent. Enter it below to link to your account.");
    } catch {
      setLinkError("Network error while sending code.");
    } finally {
      setIsLinking(false);
    }
  };

  const handleVerifyLinkOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkChannel) return;
    setLinkError("");
    setLinkInfo("");

    const trimmedOtp = linkOtp.trim();
    if (!/^\d{6}$/.test(trimmedOtp)) {
      setLinkError("Please enter the 6-digit verification code.");
      return;
    }

    setIsLinking(true);
    try {
      const res = await fetch("/api/account/link-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel: linkChannel,
          identifier: linkIdentifier.trim(),
          otp: trimmedOtp,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        setLinkError(data?.error || "Invalid or expired verification code.");
        return;
      }
      setLinkChannel(null);
      setLinkStep("identifier");
      setLinkIdentifier("");
      setLinkOtp("");
      setLinkInfo(data.message || "Contact linked to your account.");
      router.refresh();
    } catch {
      setLinkError("Unable to link contact right now.");
    } finally {
      setIsLinking(false);
    }
  };

  if (user) {
    const initial = (user.name || user.email || user.phone || "I")
      .charAt(0)
      .toUpperCase();
    return (
      <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-light pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-maroon text-white font-serif text-xl font-bold">
              {initial}
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-text">
                {user.name ? `Welcome, ${user.name}` : "Welcome to Your Ira Account"}
              </h1>
              <p className="text-xs text-text-muted mt-0.5">
                {[user.email, user.phone].filter(Boolean).join(" • ")}
                {user.role === "ADMIN" ? " • Admin" : ""}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            isLoading={isSigningOut}
            disabled={isSigningOut}
          >
            Sign Out
          </Button>
        </div>

        {/* Link missing email or mobile so all sign-in methods share one account */}
        {(!user.phone || !user.email) && (
          <div className="rounded-xl border border-border-light bg-ivory-warm p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-text">
                  Link your {!user.phone ? "Indian Mobile Number" : "Email Address"}
                </p>
                <p className="text-xs text-text-muted">
                  Keep your Google, Email, and Mobile sign-ins connected to this single account.
                </p>
              </div>
              {!linkChannel && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setLinkChannel(!user.phone ? "sms" : "email");
                    setLinkStep("identifier");
                    setLinkError("");
                    setLinkInfo("");
                  }}
                >
                  {!user.phone ? "Add Mobile Number" : "Add Email Address"}
                </Button>
              )}
            </div>

            {linkError && (
              <p role="alert" className="text-xs text-error">
                {linkError}
              </p>
            )}
            {linkInfo && (
              <p role="status" className="text-xs text-success">
                {linkInfo}
              </p>
            )}

            {linkChannel && linkStep === "identifier" && (
              <form onSubmit={handleSendLinkOtp} className="flex flex-col sm:flex-row gap-2">
                <Input
                  type={linkChannel === "email" ? "email" : "tel"}
                  placeholder={
                    linkChannel === "email" ? "you@example.com" : "+91 98765 43210"
                  }
                  value={linkIdentifier}
                  onChange={(e) => setLinkIdentifier(e.target.value)}
                  required
                />
                <Button type="submit" size="sm" isLoading={isLinking} disabled={isLinking}>
                  Send Code
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setLinkChannel(null)}
                >
                  Cancel
                </Button>
              </form>
            )}

            {linkChannel && linkStep === "otp" && (
              <form onSubmit={handleVerifyLinkOtp} className="flex flex-col sm:flex-row gap-2">
                <Input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="6-digit OTP"
                  value={linkOtp}
                  onChange={(e) =>
                    setLinkOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  required
                />
                <Button type="submit" size="sm" isLoading={isLinking} disabled={isLinking}>
                  Verify &amp; Link
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setLinkStep("identifier");
                    setLinkOtp("");
                  }}
                >
                  Back
                </Button>
              </form>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/account/orders"
            className="rounded-xl border border-border-light bg-ivory-warm p-5 hover:border-maroon transition-colors block"
          >
            <h2 className="font-serif text-lg font-semibold text-text">
              My Orders &amp; Invoices →
            </h2>
            <p className="text-xs text-text-secondary mt-1">
              Track active dispatches, view GST tax invoices, and access BIS hallmark records.
            </p>
          </Link>

          <Link
            href="/account/addresses"
            className="rounded-xl border border-border-light bg-ivory-warm p-5 hover:border-maroon transition-colors block"
          >
            <h2 className="font-serif text-lg font-semibold text-text">
              Saved Delivery Addresses →
            </h2>
            <p className="text-xs text-text-secondary mt-1">
              Manage primary shipping destinations for insured checkout.
            </p>
          </Link>
        </div>

        <div className="border-t border-border-light pt-6 flex justify-between items-center text-xs text-text-muted">
          <span>Protected by HttpOnly session cookies</span>
          <Link href="/shop">
            <Button variant="outline" size="sm">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6 max-w-lg mx-auto">
      <div className="text-center space-y-1.5">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text">
          Sign In to Ira
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary">
          Access your orders, GST invoices, and BIS hallmark certificates
        </p>
      </div>

      {/* Channel Switcher: Mobile OTP vs Email OTP */}
      <div
        role="tablist"
        aria-label="Sign-in method"
        className="grid grid-cols-2 gap-2 rounded-xl bg-ivory-warm p-1 border border-border-light"
      >
        <button
          type="button"
          role="tab"
          aria-selected={channel === "sms"}
          onClick={() => {
            setChannel("sms");
            setStep("identifier");
            setIdentifier("");
            setOtp("");
            setError("");
            setInfo("");
          }}
          className={`rounded-lg py-2 text-xs sm:text-sm font-medium transition-colors ${
            channel === "sms"
              ? "bg-white text-maroon shadow-xs"
              : "text-text-secondary hover:text-text"
          }`}
        >
          Mobile Number (OTP)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={channel === "email"}
          onClick={() => {
            setChannel("email");
            setStep("identifier");
            setIdentifier("");
            setOtp("");
            setError("");
            setInfo("");
          }}
          className={`rounded-lg py-2 text-xs sm:text-sm font-medium transition-colors ${
            channel === "email"
              ? "bg-white text-maroon shadow-xs"
              : "text-text-secondary hover:text-text"
          }`}
        >
          Email (OTP)
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-error/30 bg-error/5 px-4 py-3 text-xs sm:text-sm text-error"
        >
          {error}
        </div>
      )}

      {info && (
        <div
          role="status"
          className="rounded-lg border border-success/30 bg-success/5 px-4 py-3 text-xs sm:text-sm text-success"
        >
          {info}
        </div>
      )}

      {step === "identifier" ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          {channel === "sms" ? (
            <Input
              label="Indian Mobile Number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          ) : (
            <Input
              label="Email Address"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          )}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={isSendingOtp}
            disabled={isSendingOtp || isGoogleLoading}
          >
            Send 6-Digit Verification Code
          </Button>
          {turnstileSiteKey && (
            <>
              <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                strategy="afterInteractive"
                onLoad={() => setTurnstileLoaded(true)}
              />
              <div ref={turnstileContainerRef} className="flex justify-center pt-1" />
            </>
          )}
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div className="text-xs text-text-secondary bg-ivory-warm rounded-lg px-3 py-2 border border-border-light flex items-center justify-between">
            <span>
              Code sent to <strong className="text-text">{identifier}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setStep("identifier");
                setOtp("");
                setError("");
                setInfo("");
              }}
              className="text-maroon hover:underline font-medium"
            >
              Change
            </button>
          </div>
          <Input
            label="6-Digit Verification Code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            required
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            isLoading={isVerifyingOtp}
            disabled={isVerifyingOtp || isSendingOtp}
          >
            Verify &amp; Sign In
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-full"
            onClick={handleSendOtp}
            isLoading={isSendingOtp}
            disabled={isSendingOtp || isVerifyingOtp}
          >
            Resend Code
          </Button>
        </form>
      )}

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-border-light" />
        <span className="mx-3 shrink text-xs uppercase tracking-wider text-text-muted">
          or
        </span>
        <div className="flex-grow border-t border-border-light" />
      </div>

      {googleEnabled ? (
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full"
          onClick={handleGoogleSignIn}
          isLoading={isGoogleLoading}
          disabled={isGoogleLoading || isSendingOtp || isVerifyingOtp}
        >
          Continue with Google
        </Button>
      ) : (
        <p className="text-center text-xs text-text-muted">
          Google Sign-In will appear here once Google OAuth credentials are configured.
        </p>
      )}

      <p className="text-center text-[11px] text-text-muted leading-relaxed">
        By continuing, you agree to our{" "}
        <Link href="/terms-of-service" className="text-maroon hover:underline">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy-policy" className="text-maroon hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}

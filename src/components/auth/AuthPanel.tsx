"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signOut } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface AuthPanelProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    role: "CUSTOMER" | "ADMIN";
  } | null;
  googleEnabled: boolean;
  callbackUrl: string;
  initialError?: string;
}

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
      return "Google sign-in could not be completed. Please try again or use Email OTP.";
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
  callbackUrl,
  initialError,
}: AuthPanelProps) {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState(() => mapAuthError(initialError));
  const [info, setInfo] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !/\S+@\S+\.\S+/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSendingOtp(true);
    try {
      const res = await fetch("/api/auth/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setError(
          data?.error || "Unable to send verification code. Please try again."
        );
        return;
      }

      setEmail(trimmedEmail);
      setStep("otp");
      setInfo(
        data.message ||
          "If your email is eligible, a 6-digit verification code has been sent."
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
      setError("Please enter the 6-digit verification code sent to your email.");
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const result = await signIn("email-otp", {
        email: email.trim().toLowerCase(),
        otp: trimmedOtp,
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

  if (user) {
    const initial = (user.name || user.email || "I").charAt(0).toUpperCase();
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
                {user.email}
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

      {step === "email" ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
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
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div className="text-xs text-text-secondary bg-ivory-warm rounded-lg px-3 py-2 border border-border-light flex items-center justify-between">
            <span>
              Code sent to <strong className="text-text">{email}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setStep("email");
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

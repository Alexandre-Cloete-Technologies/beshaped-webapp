"use client";

import Link from "next/link";
import { useState } from "react";
import { z } from "zod";
import { requestPasswordReset } from "@/features/auth/api/requestPasswordReset";
import { authErrorCode, authErrorMessage } from "@/features/auth/utils/authErrors";
import { AuthCard, AuthErrorBanner, AuthField, authButtonClass, authLinkClass } from "./AuthCard";

const emailSchema = z.string().trim().pipe(z.email("Enter a valid email address."));

export function ForgotPasswordForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string>();
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setFieldError(undefined);

    const result = emailSchema.safeParse(new FormData(e.currentTarget).get("email"));
    if (!result.success) {
      setFieldError(result.error.issues[0].message);
      return;
    }

    setSubmitting(true);
    try {
      await requestPasswordReset(result.data);
      setSentTo(result.data);
    } catch (err) {
      console.error("Password reset failed:", authErrorCode(err) || err);
      setError(authErrorMessage(err, "reset"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Reset your password"
      description="Enter the email you use for your account and we'll send you a link to choose a new password."
    >
      {sentTo ? (
        <div role="status" className="mt-8 flex flex-col gap-4 text-sm leading-relaxed text-zinc-700">
          <p className="break-words">
            If an account exists for <strong>{sentTo}</strong>, we&apos;ve sent a link to reset your password. Check
            your inbox and spam folder.
          </p>
          <button type="button" onClick={() => setSentTo(null)} className={authButtonClass}>
            Send again
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
          <AuthErrorBanner message={error} />
          <AuthField
            id="email"
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="your@example.com"
            error={fieldError}
          />
          <button type="submit" disabled={submitting} className={authButtonClass}>
            {submitting ? "Sending..." : "Send reset link"}
          </button>
        </form>
      )}
      <p className="mt-4 text-center text-sm">
        <Link href="/login" className={authLinkClass}>
          Back to log in
        </Link>
      </p>
    </AuthCard>
  );
}

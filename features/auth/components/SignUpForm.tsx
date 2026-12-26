"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { MIN_PASSWORD_LENGTH, authErrorCode, authErrorMessage } from "@/features/auth/utils/authErrors";
import { AuthCard, AuthErrorBanner, AuthField, authButtonClass, authLinkClass } from "./AuthCard";

const signUpSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  // Not trimmed: spaces are part of a password, and the mobile app sends them as typed.
  password: z.string().min(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof signUpSchema>, string[]>>;

export function SignUpForm() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    const result = signUpSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!result.success) {
      setFieldErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      await signUp(result.data.name, result.data.email, result.data.password);
      router.push("/dashboard");
    } catch (err) {
      console.error("Sign up failed:", authErrorCode(err) || err);
      setError(authErrorMessage(err, "sign-up"));
      setSubmitting(false);
    }
  };

  return (
    <AuthCard title="Create your account" description="Join Beshaped and start your fitness journey.">
      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
        <AuthErrorBanner message={error} />
        <AuthField id="name" label="Name" autoComplete="name" placeholder="Your name" error={fieldErrors.name?.[0]} />
        <AuthField
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="your@example.com"
          error={fieldErrors.email?.[0]}
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
          error={fieldErrors.password?.[0]}
        />
        <button type="submit" disabled={submitting} className={authButtonClass}>
          {submitting ? "Creating account..." : "Sign Up"}
        </button>
        <p className="text-center text-xs leading-relaxed text-zinc-500">
          By signing up, you agree to the{" "}
          <Link href="/terms" className={authLinkClass}>
            terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className={authLinkClass}>
            privacy policy
          </Link>
          .
        </p>
        <p className="text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link href="/login" className={authLinkClass}>
            Log in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}

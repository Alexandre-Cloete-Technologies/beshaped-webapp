"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";
import { authErrorCode, authErrorMessage } from "@/features/auth/utils/authErrors";
import {
  AuthCard,
  AuthErrorBanner,
  AuthField,
  authButtonClass,
  authLinkClass,
} from "@/features/auth/components/AuthCard";

const loginSchema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  // Not trimmed: spaces are part of a password, and the mobile app sends them as typed.
  password: z.string().min(1, "Enter your password."),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof loginSchema>, string[]>>;

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});

    const result = loginSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!result.success) {
      setFieldErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setLoading(true);
    try {
      await signIn(result.data.email, result.data.password);
      router.push("/dashboard");
    } catch (err) {
      console.error("Login failed:", authErrorCode(err) || err);
      setError(authErrorMessage(err, "sign-in"));
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Welcome back" description="Sign in to continue your fitness journey.">
      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
        <AuthErrorBanner message={error} />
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
          autoComplete="current-password"
          placeholder="********"
          error={fieldErrors.password?.[0]}
        />
        <Link href="/forgot-password" className={`self-end text-sm ${authLinkClass}`}>
          Forgot password?
        </Link>
        <button type="submit" disabled={loading} className={authButtonClass}>
          {loading ? "Signing in..." : "Log In"}
        </button>
        <p className="text-center text-sm text-zinc-500">
          New to Beshaped?{" "}
          <Link href="/signup" className={authLinkClass}>
            Create an account
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}

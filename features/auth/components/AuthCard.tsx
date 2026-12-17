import Link from "next/link";
import type { InputHTMLAttributes, ReactNode } from "react";
import { PiArrowLeft } from "react-icons/pi";

export const authButtonClass =
  "w-full rounded-lg bg-beshaped-green px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-zinc-300";

export const authLinkClass = "font-medium text-zinc-900 underline underline-offset-2 hover:text-zinc-600";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** The card the login, sign-up and forgot-password pages share. */
export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-4 md:px-8">
      <div className="w-full max-w-[400px] rounded-2xl border border-zinc-200/90 bg-white p-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] md:p-10">
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold text-zinc-900">{title}</h1>
          <p className="text-sm leading-relaxed text-zinc-500">{description}</p>
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:border-stone-400 hover:text-zinc-900"
          >
            <PiArrowLeft className="size-4" aria-hidden />
            <span>Back to landing page</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}

export function AuthErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
      {message}
    </div>
  );
}

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export function AuthField({ id, label, error, ...inputProps }: AuthFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-zinc-700">
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

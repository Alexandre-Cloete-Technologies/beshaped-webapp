/** Plain-language messages for Firebase Auth errors. Port of the mobile app's `lib/auth-errors.ts`: change both together. */

export type AuthErrorContext = "sign-in" | "sign-up" | "reset";

export const MIN_PASSWORD_LENGTH = 6;

/** Thrown when Firebase accepted the user but the server couldn't create the session cookie. */
export class SessionError extends Error {}

export function authErrorCode(error: unknown): string {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" ? code : "";
}

export function authErrorMessage(error: unknown, context: AuthErrorContext): string {
  if (error instanceof SessionError) {
    return context === "sign-up"
      ? "Your account was created, but we couldn't sign you in. Please log in."
      : "We couldn't sign you in. Please try again.";
  }

  switch (authErrorCode(error)) {
    // Firebase reports a wrong password and an unknown email the same way, on purpose.
    case "auth/invalid-credential":
    case "auth/invalid-login-credentials":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email or password isn't right.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/too-many-requests":
      return context === "sign-in"
        ? "Too many attempts. Wait a few minutes or reset your password."
        : "Too many attempts. Wait a few minutes, then try again.";
    case "auth/network-request-failed":
      return "Couldn't connect. Check your internet and try again.";
    case "auth/email-already-in-use":
      return "There's already an account with that email. Log in instead.";
    case "auth/weak-password":
      return `Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`;
    case "auth/user-disabled":
      return "This account has been turned off. Contact your coach for help.";
    default:
      return "Something went wrong. Please try again.";
  }
}

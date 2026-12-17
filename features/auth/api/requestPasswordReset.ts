import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { authErrorCode } from "@/features/auth/utils/authErrors";

/** Emails a reset link. Never reveals whether an account exists: an unknown email counts as sent. */
export async function requestPasswordReset(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    if (authErrorCode(error) !== "auth/user-not-found") throw error;
  }
}

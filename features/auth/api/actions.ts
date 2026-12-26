"use server";

import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase-admin";

const FIVE_DAYS_IN_MS = 60 * 60 * 24 * 5 * 1000;

/** `isNew` is false when the browser already had a session cookie and this only renewed it. */
export async function createSession(token: string) {
  try {
    if (!token) throw new Error("Token required");

    // 1. Verify the token and create the session cookie
    const sessionCookie = await adminAuth.createSessionCookie(token, {
      expiresIn: FIVE_DAYS_IN_MS,
    });

    // 2. Set the cookie
    const cookieStore = await cookies();
    const isNew = !cookieStore.has("session");
    cookieStore.set("session", sessionCookie, {
      maxAge: FIVE_DAYS_IN_MS / 1000,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return { success: true, isNew };
  } catch (error) {
    console.error("Session creation error:", error);
    return { success: false, isNew: false, error: "Invalid token" };
  }
}

/** `removed` is false when there was no session cookie to delete. */
export async function deleteSession() {
  const cookieStore = await cookies();
  const removed = cookieStore.has("session");
  if (removed) cookieStore.delete("session");
  return { success: true, removed };
}

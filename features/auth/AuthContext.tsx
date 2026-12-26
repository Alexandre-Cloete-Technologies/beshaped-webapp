"use client";

import { createContext, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  createUserWithEmailAndPassword,
  type User,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import type { ProfileData, AuthContextType } from "./types/authTypes";
import { useRouter } from "next/navigation";
import { createSession, deleteSession } from "./api/actions";
import { subscribeToUserProfile } from "./api/subscribeToUserProfile";
import { SessionError } from "./utils/authErrors";


export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [error, setError] = useState<Error | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [authUser, loading] = useAuthState(auth);
  const router = useRouter();
  const uid = authUser?.uid;
  // Only the signed-in user's own profile; null while signed out or before the doc exists.
  const user = profile && profile.uid === uid ? profile : null;

  // Sign-in and the auth listener below both need the cookie; they share one request while it's running.
  const pendingSession = useRef<{ uid: string; promise: Promise<boolean> } | null>(null);

  // Resolves to true when the browser had no session cookie yet.
  const startSession = useCallback((sessionUser: User): Promise<boolean> => {
    if (pendingSession.current?.uid === sessionUser.uid) return pendingSession.current.promise;

    const promise = (async () => {
      const result = await createSession(await sessionUser.getIdToken());
      if (!result.success) throw new SessionError("Could not create the session cookie");
      return result.isNew;
    })().finally(() => {
      if (pendingSession.current?.promise === promise) pendingSession.current = null;
    });
    pendingSession.current = { uid: sessionUser.uid, promise };
    return promise;
  }, []);

  useEffect(() => {
    // Refresh only when the cookie appeared or went away. Refreshing a page that returns 404 reloads it in full,
    // which runs this again: refreshing every time would reload that page forever.
    const syncSession = async () => {
      if (authUser) {
        try {
          if (await startSession(authUser)) router.refresh();
        } catch (err) {
          console.error("Failed to sync session:", err);
        }
      } else {
        const { removed } = await deleteSession();
        if (removed) router.refresh();
      }
    }

    if (!loading) syncSession();
  }, [authUser, loading, router, startSession]);

  useEffect(() => {
    if (!uid) return;
    // Sign-out can end the listener with a permission error before cleanup runs; show no profile then.
    return subscribeToUserProfile(uid, setProfile, () => setProfile(null));
  }, [uid]);

  // Both reject on failure, so the page can show the message and stay put. They resolve once the session cookie is
  // set: /dashboard redirects to /login without it.
  const signIn = async (email: string, password: string) => {
    try {
      const { user: signedIn } = await signInWithEmailAndPassword(auth, email, password);
      await startSession(signedIn);
    } catch (error) {
      setError(error as Error);
      throw error;
    }
  };

  const signUp = async (name: string, email: string, password: string) => {
    try {
      const { user: created } = await createUserWithEmailAndPassword(auth, email, password);
      // The server creates the rest of users/{uid} (onUserCreated) and keeps a name that's already there. The
      // account exists by now, so a failed name write doesn't fail the sign-up.
      const saveName = setDoc(doc(db, "users", created.uid), { displayName: name }, { merge: true }).catch((err) =>
        console.error("Failed to save the member's name:", err),
      );
      await Promise.all([startSession(created), saveName]);
    } catch (error) {
      setError(error as Error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      setError(error as Error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, error, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};
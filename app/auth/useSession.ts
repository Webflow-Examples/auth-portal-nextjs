"use client";

import { useCallback, useEffect, useState } from "react";
import type { User } from "./types";

const SESSION_KEY = "wf-auth-session";

/**
 * SECURITY NOTE — this is a mock-auth template.
 *
 * The "session" lives entirely in sessionStorage, which means a user can open
 * DevTools and forge a session with arbitrary email/name/role. Validating the
 * shape (below) only protects against accidentally bad data — it does NOT
 * protect against intentional tampering.
 *
 * For real authentication you must verify the session on the server every
 * request (signed cookie, JWT verified server-side, opaque token resolved
 * against a session store, etc.). Treat this hook as a UI scaffold, not a
 * security boundary.
 */

function isValidUser(x: unknown): x is User {
  if (!x || typeof x !== "object") return false;
  const u = x as Record<string, unknown>;
  return (
    typeof u.email === "string" &&
    typeof u.name === "string" &&
    (u.role === "admin" || u.role === "member")
  );
}

function readSession(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidUser(parsed)) {
      // Self-heal: remove the bad value so we don't keep failing on every read.
      window.sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    // JSON.parse threw — same self-heal as above.
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore — storage might be unavailable
    }
    return null;
  }
}

/**
 * React hook that reads/writes the current user from sessionStorage.
 *
 * sessionStorage is intentional: the session lives only as long as the tab is
 * open, mirroring the privacy posture of a real authed portal. Swap to
 * localStorage if you want "remember me" behavior.
 */
export function useSession() {
  // Lazy init so SSR (Next.js, Astro server) doesn't throw on `window`.
  const [user, setUser] = useState<User | null>(() => readSession());

  // Re-hydrate on mount in case the SSR pass produced a different value than
  // what's actually in sessionStorage (the server can't see it). The functional
  // setter avoids closing over a stale `user` from the first render.
  useEffect(() => {
    const fromStorage = readSession();
    if (fromStorage) setUser((prev) => prev ?? fromStorage);
  }, []);

  const signIn = useCallback((next: User) => {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
    setUser(next);
  }, []);

  const signOut = useCallback(() => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  return { user, signIn, signOut };
}

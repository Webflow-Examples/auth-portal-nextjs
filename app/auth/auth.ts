import type { User } from "./types";
import { DEMO_USERS } from "./users";

/**
 * Verify credentials against the seed user list.
 * Returns the public-safe user (without password) on success, or null on failure.
 *
 * This is the only auth primitive that's safe to test in isolation — the React
 * hook in useSession.ts handles persistence (sessionStorage) separately so this
 * function stays pure and side-effect free.
 */
export function verifyCredentials(email: string, password: string): User | null {
  const trimmed = email.trim().toLowerCase();
  const record = DEMO_USERS.find(
    (u) => u.email.toLowerCase() === trimmed && u.password === password,
  );
  if (!record) return null;
  return { email: record.email, name: record.name, role: record.role };
}

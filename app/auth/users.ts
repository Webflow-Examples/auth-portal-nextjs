import type { UserRecord } from "./types";

// Demo credentials for the template. In production, replace this list with a
// real user store (Cloudflare KV/D1, an auth provider, etc.) and never ship
// plaintext passwords to the client.
export const DEMO_USERS: UserRecord[] = [
  {
    email: "demo@webflow.com",
    password: "demo1234",
    name: "Demo User",
    role: "member",
  },
  {
    email: "admin@webflow.com",
    password: "admin1234",
    name: "Admin",
    role: "admin",
  },
];

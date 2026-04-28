/** A user as we expose it client-side — never carries the password. */
export interface User {
  email: string;
  name: string;
  role: "admin" | "member";
}

/**
 * A user record stored in the seed list, including the password.
 * For the demo the password is plaintext; in production replace this with
 * a hashed value (and never expose UserRecord to the client).
 */
export interface UserRecord extends User {
  password: string;
}

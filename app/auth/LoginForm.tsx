"use client";

import { useState } from "react";
import type { User } from "./types";
import { verifyCredentials } from "./auth";
import { DEMO_USERS } from "./users";

interface Props {
  onLogin: (user: User) => void;
}

export function LoginForm({ onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // verifyCredentials is synchronous because it's mock auth. When you wire a
    // real backend, replace with `await api.signIn(...)` and add a loading
    // state to disable the submit button while the request is in flight.
    const user = verifyCredentials(email, password);
    if (user) {
      setError(null);
      onLogin(user);
    } else {
      setError("Invalid email or password.");
    }
  };

  const fillDemo = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  };

  return (
    <div className="auth__panel auth__panel--login">
      <header className="auth__panel-header">
        <h1>Sign in</h1>
        <p className="auth__sub">
          Welcome back. Enter your credentials to access the portal.
        </p>
      </header>

      <form className="auth__form" onSubmit={submit} noValidate>
        <label className="auth__field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="auth__field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {error && (
          <p className="auth__field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="auth__primary">
          Sign in
        </button>
      </form>

      <details className="auth__demo">
        <summary>Demo credentials</summary>
        <p className="auth__demo-help">
          Click any account to fill the form. Replace these in{" "}
          <code>auth/users.ts</code> when you adopt this template.
        </p>
        <ul className="auth__demo-list">
          {DEMO_USERS.map((u) => (
            <li key={u.email}>
              <button
                type="button"
                className="auth__secondary"
                onClick={() => fillDemo(u.email, u.password)}
              >
                <span className="auth__demo-email">{u.email}</span>
                <span className="auth__demo-pw">{u.password}</span>
                <span className="auth__pill">{u.role}</span>
              </button>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

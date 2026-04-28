"use client";

import type { User } from "./types";

interface Props {
  user: User;
  onLogout: () => void;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Dashboard({ user, onLogout }: Props) {
  return (
    <div className="auth__panel auth__panel--dashboard">
      <header className="auth__panel-header">
        <p className="auth__eyebrow">Signed in</p>
        <h1>Welcome back, {user.name.split(" ")[0]}.</h1>
        <p className="auth__sub">
          You're now inside the protected area of the portal. Anything you put
          here will only be visible to authenticated users.
        </p>
      </header>

      <section className="auth__profile" aria-label="Account">
        <div className="auth__avatar" aria-hidden="true">
          {initials(user.name)}
        </div>
        <dl className="auth__profile-info">
          <dt>Name</dt>
          <dd>{user.name}</dd>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Role</dt>
          <dd>
            <span className="auth__pill">{user.role}</span>
          </dd>
        </dl>
      </section>

      <div className="auth__actions">
        <button type="button" className="auth__secondary" onClick={onLogout}>
          Sign out
        </button>
      </div>
    </div>
  );
}

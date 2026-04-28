"use client";

import { Chrome } from "./Chrome";
import { Dashboard } from "./Dashboard";
import { LoginForm } from "./LoginForm";
import { useSession } from "./useSession";

interface Props {
  framework: string;
  repoUrl: string;
}

// Single React entry point so Astro can hydrate everything as one island and
// so the same component shape works across all three frameworks.
export function AuthApp({ framework, repoUrl }: Props) {
  const { user, signIn, signOut } = useSession();

  return (
    <Chrome appName="Auth portal" framework={framework} repoUrl={repoUrl}>
      <div className="auth">
        {user ? (
          <Dashboard user={user} onLogout={signOut} />
        ) : (
          <LoginForm onLogin={signIn} />
        )}
      </div>
    </Chrome>
  );
}

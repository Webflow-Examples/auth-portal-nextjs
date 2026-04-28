import { AuthApp } from "./auth/AuthApp";
import "./auth/auth.css";

export default function Home() {
  return (
    <AuthApp
      framework="Next.js"
      repoUrl="https://github.com/Webflow-Examples/auth-portal-nextjs"
    />
  );
}

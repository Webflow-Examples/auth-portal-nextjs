import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auth Portal",
  description: "A minimal user-authed portal template, deployable in one click.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

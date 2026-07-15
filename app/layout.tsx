import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reinvent-to-Win 48H | Agentic AI Client Value Factory",
  description: "Turn a client challenge into an evidence-backed, demo-ready AI solution in 48 hours.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

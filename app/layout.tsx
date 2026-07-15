import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reinvent-to-Win 48H | AI客户价值工厂",
  description: "Turn business challenges and recordings into evidence-backed, demo-ready AI solutions.",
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

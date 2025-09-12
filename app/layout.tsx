 import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Praktikum 1",
  description: "Belajar Next.js Dasar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


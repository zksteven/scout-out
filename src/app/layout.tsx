import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scout Out — Your Personal Events Scout",
  description: "Get a curated weekly email with handpicked local events based on your interests. Your personal events scout, delivered weekly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Oswald, Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scout Out — Your city, freshly scouted",
  description:
    "Every week our AI Scout reads every event listing in your city and sends you the few actually worth your evening. We scout the sources so you can get out.",
  openGraph: {
    title: "Scout Out — Your city, freshly scouted",
    description:
      "Every week our AI Scout reads every event listing in your city and sends you the few actually worth your evening.",
    siteName: "Scout Out",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scout Out — Your city, freshly scouted",
    description:
      "Every week our AI Scout reads every event listing in your city and sends you the few actually worth your evening.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${lora.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

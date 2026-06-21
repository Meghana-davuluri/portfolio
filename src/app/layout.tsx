import type { Metadata } from "next";
import { Nunito_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CursorGlow } from "@/components/Interactive";

// Soft, rounded humanist sans for body.
const sans = Nunito_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Fraunces — a soft, graceful display serif (feminine, elegant) for headings.
// Variable font: omit `weight` so all weights are available; SOFT axis rounds
// the terminals for a gentler, girly feel.
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "Sai Meghana Davuluri — AI Engineer & Founder";
const DESC =
  "AI engineer and solo founder. I build AI products end-to-end — FaceFind, ApexLot, Ask ABHI and more.";

export const metadata: Metadata = {
  metadataBase: new URL("https://meghana-davuluri.github.io"),
  title: TITLE,
  description: DESC,
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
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
      className={`${sans.variable} ${display.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-bg text-fg font-sans">
        <CursorGlow />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StockAgent — AI Stock Trading Simulation",
  description:
    "Watch Claude-powered AI investors with unique personalities trade stocks, react to market events, and compete for the highest net worth.",
  openGraph: {
    title: "StockAgent — AI Stock Trading Simulation",
    description:
      "Five AI agents. One market. Who wins? Interactive demo of multi-agent stock trading powered by Claude.",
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
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#06080f] text-slate-100">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stockpilot.vercel.app"),
  title: {
    default: "StockPilot — Inventory Intelligence for Modern Retail",
    template: "%s · StockPilot",
  },
  description:
    "StockPilot is a real-time inventory command center with AI insights, low-stock intelligence, and a beautiful operator experience. Built for hardware retailers and beyond.",
  keywords: [
    "inventory management",
    "retail software",
    "stock control",
    "point of sale",
    "AI inventory insights",
    "ERP",
  ],
  authors: [{ name: "Shahriar Ahmed" }],
  openGraph: {
    title: "StockPilot — Inventory Intelligence for Modern Retail",
    description:
      "A real-time inventory command center with AI insights and a beautiful operator experience.",
    type: "website",
    siteName: "StockPilot",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

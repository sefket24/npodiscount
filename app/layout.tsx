import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "npodiscount — Free tools and discounts for nonprofits",
  description:
    "Find free software tools and exclusive discounts for your nonprofit in seconds. Google for Nonprofits, Canva, Slack, HubSpot, and more.",
  openGraph: {
    title: "npodiscount — Free tools for nonprofits",
    description:
      "Find free tools and discounts for your nonprofit in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}

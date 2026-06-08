import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SEAZO – Fresh Seafood Delivered in 2 Hours | Ulwe, Navi Mumbai",
  description:
    "Order fresh fish, tiger prawns, crabs & lobsters online. Delivered chilled (never frozen) to Ulwe Sector 5, 8 & 17 within 2 hours. FSSAI certified. Chemical-free seafood.",
  keywords: "fresh fish delivery Ulwe, seafood online Navi Mumbai, SEAZO, tiger prawns, surmai, crab delivery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

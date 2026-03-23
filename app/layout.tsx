import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-var",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Osteria del Lago | Fine Italian Cuisine — Naperville, IL",
  description:
    "Handcrafted Italian cuisine rooted in tradition. Fresh pasta, imported wines, and seasonal dishes in the heart of the Chicago suburbs.",
  keywords: "Italian restaurant Naperville, Italian food Chicago suburbs, fine dining Naperville, Osteria del Lago",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

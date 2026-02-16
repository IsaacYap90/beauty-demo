import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glow Aesthetics SG | 光彩美学 — Premium Aesthetic Clinic",
  description: "Singapore's premier aesthetic clinic offering advanced treatments. Reveal your best self with our AI-powered skin analysis and personalized treatment plans.",
  keywords: "aesthetic clinic singapore, botox, fillers, laser treatment, skin analysis, beauty clinic",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white antialiased">{children}</body>
    </html>
  );
}

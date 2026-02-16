import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glow Aesthetics SG | 光彩美学 — Premium Aesthetic Clinic",
  description: "Singapore's premier aesthetic clinic. AI-powered skin analysis, luxury treatments, and personalized beauty solutions. Book your consultation today.",
  keywords: "aesthetic clinic singapore, botox, fillers, laser treatment, skin analysis, beauty clinic",
  openGraph: {
    title: "Glow Aesthetics SG | 光彩美学",
    description: "Reveal Your Best Self — Premium aesthetic treatments powered by AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getT } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap" });

export const metadata: Metadata = {
  title: process.env.BRAND_NAME || "Riad Artisans Marrakech",
  description: "Technical maintenance and repairs in Marrakech — plumbing, electricity, air conditioning — for riads, hotels, houses, villas and businesses. Traditional crafts too.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, dir } = await getT();
  return (
    <html lang={locale} dir={dir} className={`${jakarta.variable} ${plexArabic.variable} scroll-smooth`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}

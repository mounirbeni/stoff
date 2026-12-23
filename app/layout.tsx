import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap" });

const NAME = process.env.BRAND_NAME || "STE BOUADI";
const DESCRIPTION = "Technical maintenance and repairs in Marrakech — plumbing, electricity, air conditioning — for riads, hotels, houses, villas and businesses. Traditional crafts too.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: NAME,
  description: DESCRIPTION,
  applicationName: NAME,
  alternates: { canonical: "/" },
  verification: { google: "jGlphFcmGNpeQg5IdzUxNKA4qKwC0GA6bFxaHnES_B0" },
  openGraph: {
    type: "website", url: "/", siteName: NAME, locale: "fr_MA", alternateLocale: ["ar_MA", "en_GB", "es_ES"],
    title: `${NAME} — Maintenance & dépannage à Marrakech`, description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: NAME, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#006233", colorScheme: "only light" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, dir } = await getT();
  return (
    <html lang={locale} dir={dir} className={`${jakarta.variable} ${plexArabic.variable} scroll-smooth`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}

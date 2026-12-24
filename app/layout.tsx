import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getT } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic", display: "swap" });

const NAME = process.env.BRAND_NAME || "STE BOUADI";
const META = {
  fr: { title: `${NAME} — Plombier, électricien & climatisation à Marrakech`, description: "Maintenance et dépannage technique à Marrakech : plomberie, électricité, climatisation, chauffe-eau, piscines et rénovation pour riads, hôtels, maisons, villas et entreprises. Devis gratuit.", og: "fr_MA" },
  ar: { title: `${NAME} — ترصيص وكهرباء وتكييف في مراكش`, description: "صيانة وإصلاح تقني في مراكش: الترصيص والكهرباء والتكييف وسخانات الماء والمسابح والتجديد للرياضات والفنادق والمنازل والفيلات والشركات. عرض سعر مجاني.", og: "ar_MA" },
  en: { title: `${NAME} — Plumber, electrician & air conditioning in Marrakech`, description: "Technical maintenance and repairs in Marrakech: plumbing, electricity, air conditioning, water heaters, pools and renovation for riads, hotels, houses, villas and businesses. Free quote.", og: "en_GB" },
  es: { title: `${NAME} — Fontanero, electricista y climatización en Marrakech`, description: "Mantenimiento y reparaciones técnicas en Marrakech: fontanería, electricidad, climatización, calentadores, piscinas y renovación para riads, hoteles, casas, villas y empresas. Presupuesto gratis.", og: "es_ES" },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getT();
  const m = META[locale as keyof typeof META] ?? META.fr;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: m.title, template: `%s — ${NAME}` },
    description: m.description,
    applicationName: NAME,
    keywords: ["Marrakech", "plombier Marrakech", "électricien Marrakech", "climatisation Marrakech", "maintenance riad", "dépannage Marrakech", "STE BOUADI"],
    alternates: { canonical: "/" },
    verification: { google: "jGlphFcmGNpeQg5IdzUxNKA4qKwC0GA6bFxaHnES_B0" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { type: "website", url: "/", siteName: NAME, locale: m.og, title: m.title, description: m.description },
    twitter: { card: "summary_large_image", title: m.title, description: m.description },
    other: { "geo.region": "MA-MAR", "geo.placename": "Marrakech" },
  };
}

export const viewport: Viewport = { themeColor: "#006233", colorScheme: "only light" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, dir } = await getT();
  return (
    <html lang={locale} dir={dir} className={`${jakarta.variable} ${plexArabic.variable} scroll-smooth`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}

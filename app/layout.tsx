import type { Metadata } from "next";
import "./globals.css";
import { getT } from "@/lib/i18n";

export const metadata: Metadata = {
  title: process.env.BRAND_NAME || "Riad Artisans Marrakech",
  description: "Artisans & technicians for the riads of Marrakech — zellige, tadelakt, cedar wood, plumbing, electricity.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, dir } = await getT();
  return (
    <html lang={locale} dir={dir}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}

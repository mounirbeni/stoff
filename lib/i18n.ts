import { cookies } from "next/headers";
import { DICTS, INTL_LOCALE, LOCALES, type DictKey, type Locale } from "./dict";

export async function getLocale(): Promise<Locale> {
  const v = (await cookies()).get("lang")?.value as Locale | undefined;
  return v && (LOCALES as readonly string[]).includes(v) ? v : "fr";
}

export async function getT() {
  const locale = await getLocale();
  const d = DICTS[locale];
  const t = (k: DictKey | string) => (d as Record<string, string>)[k] ?? k;
  const intl = INTL_LOCALE[locale];
  const money = (n: number | string | null | undefined) =>
    new Intl.NumberFormat(intl, { style: "currency", currency: "MAD", maximumFractionDigits: 2 }).format(Number(n || 0));
  const date = (s: string | null | undefined, opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short", year: "numeric" }) =>
    s ? new Intl.DateTimeFormat(intl, { ...opts, timeZone: "UTC" }).format(new Date(s.slice(0, 10) + "T00:00:00Z")) : "—";
  return { t, locale, dir: locale === "ar" ? "rtl" : "ltr", money, date };
}

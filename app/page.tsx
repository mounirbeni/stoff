import Link from "next/link";
import { getT } from "@/lib/i18n";
import { db, type Row } from "@/lib/db";
import { DICTS, TRADES } from "@/lib/dict";
import { brand } from "@/lib/brand";
import LangSwitcher from "@/components/LangSwitcher";
import { QuoteForm } from "@/components/ClientBits";

export const dynamic = "force-dynamic";

const ICONS: Record<string, string> = {
  plumbing: "🚰", electricity: "⚡", zellige: "🔷", tadelakt: "🏺", carpentry: "🪵",
  painting: "🎨", masonry: "🧱", ironwork: "⚜️", ac: "❄️", general: "🛠️",
};

export default async function Home() {
  const { t, locale, date } = await getT();
  let work: Row[] = [];
  try {
    work = await db()`SELECT j.id, j.title, j.trade, j.description, j.scheduled_date::text AS d, r.neighborhood
      FROM jobs j LEFT JOIN riads r ON r.id = j.riad_id
      WHERE j.is_public AND j.status = 'done' ORDER BY j.scheduled_date DESC NULLS LAST, j.id DESC LIMIT 9`;
  } catch { /* database not configured yet */ }

  return (
    <div>
      <header className="zellige text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <span className="font-display text-lg font-bold">{brand.name}</span>
          <div className="flex items-center gap-3">
            <LangSwitcher current={locale} light />
            <Link href="/admin" className="hidden rounded-md border border-white/30 px-3 py-1 text-xs font-semibold hover:bg-white/10 sm:inline">{t("admin_area")}</Link>
          </div>
        </nav>
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:pt-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-200">{t("hero_kicker")}</p>
          <h1 className="font-display max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{t("hero_title")}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">{t("hero_sub")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="btn px-6 py-3 text-base">{t("cta_quote")}</a>
            <a href="#work" className="rounded-lg border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">{t("cta_work")}</a>
          </div>
        </section>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display mb-8 text-3xl font-bold">{t("services_title")}</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TRADES.map((tr) => (
            <div key={tr} className="card text-center">
              <div className="mb-2 text-3xl">{ICONS[tr]}</div>
              <div className="text-sm font-semibold">{t("trade_" + tr)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display mb-8 text-3xl font-bold">{t("why_title")}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border-s-4 border-terra ps-4">
                <h3 className="mb-2 text-lg font-bold">{t(`why${i}_t`)}</h3>
                <p className="text-ink/70">{t(`why${i}_d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display mb-8 text-3xl font-bold">{t("portfolio_title")}</h2>
        {work.length === 0 ? <p className="text-ink/60">{t("portfolio_empty")}</p> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((w) => (
              <article key={w.id} className="card">
                <div className="mb-3 flex items-center justify-between text-xs text-ink/50">
                  <span className="rounded-full bg-sand px-2 py-0.5 font-semibold text-terra-dark">{ICONS[w.trade]} {t("trade_" + w.trade)}</span>
                  <span>{date(w.d, { month: "short", year: "numeric" })}</span>
                </div>
                <h3 className="font-bold">{w.title}</h3>
                {w.neighborhood && <p className="text-xs text-ink/50">📍 {w.neighborhood}, Marrakech</p>}
                {w.description && <p className="mt-2 line-clamp-4 text-sm text-ink/70">{w.description}</p>}
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="quote" className="bg-sand-dark/50 py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl font-bold">{t("quote_title")}</h2>
          <p className="mb-6 mt-2 text-ink/70">{t("quote_sub")}</p>
          <div className="card"><QuoteForm t={DICTS[locale]} /></div>
          {(brand.phone || brand.email) && (
            <p className="mt-6 flex flex-wrap gap-6 text-sm">
              {brand.phone && <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="font-semibold text-terra-dark">📞 {brand.phone}</a>}
              {brand.phone && <a href={`https://wa.me/${brand.phone.replace(/\D/g, "")}`} className="font-semibold text-cedar">💬 WhatsApp</a>}
              {brand.email && <a href={`mailto:${brand.email}`} className="font-semibold text-terra-dark">✉️ {brand.email}</a>}
            </p>
          )}
        </div>
      </section>

      <footer className="zellige py-8 text-center text-sm text-white/70">
        © {new Date().getFullYear()} {brand.name} — Marrakech. {t("rights")}
      </footer>
    </div>
  );
}

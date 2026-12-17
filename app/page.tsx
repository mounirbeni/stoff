import Link from "next/link";
import { ArrowRight, CalendarCheck, ClipboardList, FileText, Gem, HardHat, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { getT } from "@/lib/i18n";
import { db, type Row } from "@/lib/db";
import { DICTS, TRADES } from "@/lib/dict";
import { brand } from "@/lib/brand";
import LangSwitcher from "@/components/LangSwitcher";
import { QuoteForm } from "@/components/ClientBits";
import TradeIcon from "@/components/TradeIcon";
import BeforeAfter from "@/components/BeforeAfter";
import { LogoMark } from "@/components/Logo";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { t, locale, date } = await getT();
  let work: Row[] = [];
  let site: Row[] = [];
  try {
    work = await db()`SELECT j.id, j.title, j.trade, j.description, j.scheduled_date::text AS d, r.neighborhood,
        (SELECT id FROM photos WHERE job_id=j.id AND kind='before' ORDER BY id LIMIT 1) AS before_id,
        (SELECT id FROM photos WHERE job_id=j.id AND kind='after' ORDER BY id LIMIT 1) AS after_id,
        (SELECT id FROM photos WHERE job_id=j.id AND kind='gallery' ORDER BY id LIMIT 1) AS gallery_id
      FROM jobs j LEFT JOIN riads r ON r.id = j.riad_id
      WHERE j.is_public AND j.status = 'done' ORDER BY j.scheduled_date DESC NULLS LAST, j.id DESC LIMIT 9`;
    site = await db()`SELECT id, kind FROM photos WHERE job_id IS NULL AND kind IN ('hero','about')`;
  } catch { /* database not configured yet */ }
  const hero = site.find((p) => p.kind === "hero")?.id;
  const about = site.find((p) => p.kind === "about")?.id;
  const phoneDigits = brand.phone.replace(/\D/g, "");

  const nav = [["#services", "nav_services"], ["#about", "nav_about"], ["#work", "nav_work"], ["#contact", "nav_contact"]];

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-sand-dark bg-white/95 text-ink backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
          <a href="#top" className="flex items-center gap-3">
            <LogoMark className="size-9 text-terra" />
            <span className="font-display text-lg font-semibold tracking-wide">{brand.name}</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-ink/70 lg:flex">
            {nav.map(([href, k]) => <a key={href} href={href} className="transition hover:text-terra">{t(k)}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitcher current={locale} />
            <a href="#contact" className="btn hidden sm:inline-flex">{t("cta_quote")}</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-cedar text-white">
        {hero ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/photo/${hero}`} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        ) : <div className="zellige absolute inset-0 -z-20" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cedar/95 via-cedar/70 to-cedar/20 rtl:bg-gradient-to-l" />
        <div className="mx-auto w-full max-w-7xl px-5 py-24">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <MapPin className="size-3.5" />{t("hero_kicker")}
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-6xl">{t("hero_title")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{t("hero_sub")}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-base font-semibold text-terra shadow-sm transition hover:bg-sand">{t("cta_quote")}<ArrowRight className="size-4 rtl:rotate-180" /></a>
            <a href="#work" className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10">{t("cta_work")}</a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-sand-dark bg-sand">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-sand-dark px-5 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="px-4 py-8 text-center">
              <div className="font-display text-3xl font-semibold text-terra-dark">{t(`stat${i}_v`)}</div>
              <div className="mt-1 text-sm text-ink/60">{t(`stat${i}_l`)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-16 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle kicker={t("nav_services")} title={t("services_title")} sub={t("services_sub")} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-sand-dark bg-sand-dark grid-cols-2 lg:grid-cols-5">
            {TRADES.map((tr) => (
              <div key={tr} className="group bg-white p-4 transition hover:bg-sand sm:p-6">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-terra/10 text-terra transition group-hover:bg-terra group-hover:text-white">
                  <TradeIcon trade={tr} className="size-6" />
                </div>
                <h3 className="font-semibold">{t("trade_" + tr)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{t(`trade_${tr}_d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-16 bg-sand py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-cedar shadow-xl">
              {about ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/photo/${about}`} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="zellige flex h-full items-center justify-center"><LogoMark className="size-24 text-white/15" /></div>
              )}
            </div>
            <div className="absolute -bottom-6 end-6 hidden rounded-xl bg-white p-5 shadow-lg sm:block">
              <div className="flex items-center gap-3">
                <ShieldCheck className="size-8 text-cedar" strokeWidth={1.6} />
                <div className="text-sm font-semibold leading-tight">{t("why3_t")}</div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terra">{t("about_kicker")}</p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{t("about_title")}</h2>
            <p className="mt-5 leading-relaxed text-ink/70">{t("about_text")}</p>
            <ul className="mt-8 space-y-5">
              {([[Gem, 1], [CalendarCheck, 2], [FileText, 3]] as const).map(([Icon, i]) => (
                <li key={i} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white text-terra shadow-sm"><Icon className="size-5" strokeWidth={1.7} /></span>
                  <div>
                    <h3 className="font-semibold">{t(`why${i}_t`)}</h3>
                    <p className="text-sm text-ink/60">{t(`why${i}_d`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle kicker={t("nav_about")} title={t("process_title")} />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {([[ClipboardList, 1], [MapPin, 2], [HardHat, 3], [FileText, 4]] as const).map(([Icon, i]) => (
              <li key={i} className="relative rounded-2xl border border-sand-dark p-6">
                <span className="font-display absolute end-5 top-4 text-4xl font-semibold text-sand-dark">0{i}</span>
                <Icon className="size-7 text-terra" strokeWidth={1.6} />
                <h3 className="mt-5 font-semibold">{t(`step${i}_t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{t(`step${i}_d`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Portfolio */}
      <section id="work" className="scroll-mt-16 bg-cedar py-24 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle light kicker={t("nav_work")} title={t("portfolio_title")} sub={t("portfolio_sub")} />
          {work.length === 0 ? <p className="mt-10 text-center text-white/60">{t("portfolio_empty")}</p> : (
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((w) => {
                const single = w.after_id ?? w.gallery_id ?? w.before_id;
                return (
                  <article key={w.id} className="overflow-hidden rounded-2xl bg-white text-ink shadow-lg">
                    <div className="relative aspect-[4/3] bg-sand">
                      {w.before_id && w.after_id ? (
                        <BeforeAfter before={`/photo/${w.before_id}`} after={`/photo/${w.after_id}`} beforeLabel={t("before")} afterLabel={t("after")} />
                      ) : single ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/photo/${single}`} alt={w.title} className="h-full w-full object-cover" />
                      ) : (
                        <div className="zellige flex h-full items-center justify-center text-white/80"><TradeIcon trade={w.trade} className="size-14" /></div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wide text-terra"><TradeIcon trade={w.trade} className="size-3.5" />{t("trade_" + w.trade)}</span>
                        <span className="text-ink/40">{date(w.d, { month: "short", year: "numeric" })}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold">{w.title}</h3>
                      {w.neighborhood && <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink/50"><MapPin className="size-3" />{w.neighborhood}, Marrakech</p>}
                      {w.description && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/60">{w.description}</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-16 bg-sand py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terra">{t("nav_contact")}</p>
            <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">{t("contact_title")}</h2>
            <p className="mt-3 text-ink/70">{t("contact_sub")}</p>
            <ul className="mt-8 space-y-4">
              {brand.phone && <ContactItem icon={<Phone className="size-5" />} label={t("call_us")} value={brand.phone} href={`tel:+${phoneDigits}`} ltr />}
              {brand.phone && <ContactItem icon={<MessageCircle className="size-5" />} label={t("whatsapp")} value={brand.phone} href={`https://wa.me/${phoneDigits}`} ltr />}
              {brand.email && <ContactItem icon={<Mail className="size-5" />} label={t("write_us")} value={brand.email} href={`mailto:${brand.email}`} ltr />}
              <ContactItem icon={<MapPin className="size-5" />} label={t("location")} value={t("location_v")} />
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
            <h3 className="font-display text-xl font-semibold">{t("quote_title")}</h3>
            <p className="mb-6 mt-1 text-sm text-ink/60">{t("quote_sub")}</p>
            <QuoteForm t={DICTS[locale]} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cedar text-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <LogoMark className="size-8 text-white/15" />
            <span className="font-display font-semibold text-white">{brand.name}</span>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm">
            {nav.map(([href, k]) => <a key={href} href={href} className="hover:text-white">{t(k)}</a>)}
            <Link href="/admin" className="hover:text-white">{t("admin_area")}</Link>
          </nav>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">© {new Date().getFullYear()} {brand.name} — Marrakech. {t("rights")}</div>
      </footer>
    </div>
  );
}

function SectionTitle({ kicker, title, sub, light }: { kicker: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-mint" : "text-terra"}`}>{kicker}</p>
      <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {sub && <p className={`mt-4 ${light ? "text-white/70" : "text-ink/60"}`}>{sub}</p>}
      <div className={`mx-auto mt-6 h-0.5 w-14 ${light ? "bg-mint/60" : "bg-terra"}`} />
    </div>
  );
}

function ContactItem({ icon, label, value, href, ltr }: { icon: React.ReactNode; label: string; value: string; href?: string; ltr?: boolean }) {
  const body = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white text-terra shadow-sm">{icon}</span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</span>
        <span className="font-medium" dir={ltr ? "ltr" : undefined}>{value}</span>
      </span>
    </>
  );
  return <li>{href ? <a href={href} className="flex items-center gap-4 hover:text-terra">{body}</a> : <div className="flex items-center gap-4">{body}</div>}</li>;
}

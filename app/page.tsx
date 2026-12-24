import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, CircleCheck, ClipboardList, FileText, Gem, HardHat, Mail, MapPin, MessageCircle, Phone, MessagesSquare } from "lucide-react";
import { getT } from "@/lib/i18n";
import { db, type Row } from "@/lib/db";
import { CRAFT_TRADES, DICTS, TECH_TRADES, TRADES } from "@/lib/dict";
import { brand } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";
import { KEYWORDS, TOPICS } from "@/lib/keywords";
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
      WHERE j.is_public AND j.status = 'done' AND EXISTS (SELECT 1 FROM photos p WHERE p.job_id = j.id) ORDER BY j.scheduled_date DESC NULLS LAST, j.id DESC LIMIT 6`;
    site = await db()`SELECT id, kind FROM photos WHERE job_id IS NULL AND (kind IN ('hero','about','contact') OR kind LIKE 'trade\\_%')`;
  } catch { /* database not configured yet */ }
  const hero = site.find((p) => p.kind === "hero")?.id;
  const about = site.find((p) => p.kind === "about")?.id;
  const contactPhoto = site.find((p) => p.kind === "contact")?.id;
  const tradePhotos = new Map<string, number>(site.filter((p) => p.kind.startsWith("trade_")).map((p) => [p.kind.slice(6), p.id]));
  const phoneDigits = brand.phone.replace(/\D/g, "");
  const nav = [["#services", "nav_services"], ["#about", "nav_about"], ["#work", "nav_work"], ["#contact", "nav_contact"]];

  return (
    <div className="overflow-x-clip bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(brand, t, locale, hero)).replace(/</g, "\\u003c") }} />
      {/* Floating navbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-white/95 px-4 shadow-sm shadow-ink/5 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <LogoMark className="size-8 text-terra" />
            <span className="hidden truncate text-[15px] font-bold tracking-tight min-[380px]:block brand-name">{brand.name}</span>
          </a>
          <nav className="hidden items-center gap-1 text-sm font-medium text-ink/70 lg:flex">
            {nav.map(([href, k]) => <a key={href} href={href} className="rounded-full px-4 py-2 transition hover:bg-sand hover:text-ink">{t(k)}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            {phoneDigits && (
              <a href={`tel:+${phoneDigits}`} aria-label={t("urgent_call")} className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3.5 py-2 text-sm font-bold text-white shadow-md shadow-red-600/30 transition hover:bg-red-700">
                {t("urgent")}
              </a>
            )}
            <LangSwitcher current={locale} />
            <a href="#contact" className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-terra sm:inline-flex">
              {t("cta_quote")}<ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="px-3 pt-20 pb-10 sm:px-4 sm:pt-24">
        <div className="relative isolate mx-auto flex max-w-7xl lg:min-h-[700px] items-end overflow-hidden rounded-[2rem] bg-cedar text-white sm:rounded-[2.5rem] lg:items-center">
          {hero && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/photo/${hero}`} alt={t("hero_title")} fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover max-lg:h-[50%] max-lg:object-[22%_60%] max-lg:[mask-image:linear-gradient(to_bottom,black_60%,transparent)] lg:object-[35%_center] lg:-scale-x-100 lg:rtl:scale-x-100" />
          )}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cedar from-40% via-cedar/30 via-55% to-cedar/0 to-70% lg:bg-gradient-to-r lg:from-cedar lg:via-cedar/75 lg:to-transparent rtl:lg:bg-gradient-to-l" />
          <div className="w-full px-5 pt-44 pb-7 sm:px-12 sm:pt-72 lg:max-w-[52%] lg:py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold sm:text-xs text-white backdrop-blur-md">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-mint/70" /><span className="relative inline-flex size-2 rounded-full bg-mint" /></span>
              {t("hero_kicker")}
            </span>
            <h1 className="font-display mt-4 text-[2.1rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[3.6rem]">{t("hero_title")}</h1>
            <p className="mt-4 line-clamp-3 max-w-xl text-[15px] leading-relaxed sm:line-clamp-none text-white/75 sm:mt-6 sm:text-lg">{t("hero_sub")}</p>
            <div className="mt-6 grid gap-2.5 sm:mt-9 sm:flex sm:flex-wrap">
              <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-terra shadow-lg sm:py-4 shadow-black/20 transition hover:bg-sand">
                {t("cta_quote")}<ArrowRight className="size-4 transition group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </a>
              <a href="tel:+212601439975" className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-7 py-3 sm:py-[14px] text-[15px] font-semibold text-white transition hover:bg-white/10">
                <MessagesSquare className="size-4" />{t("free_consult")}<ArrowRight className="size-4 transition group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </a>
              <a href="#work" className="hidden items-center sm:inline-flex justify-center gap-2 rounded-full px-5 py-2 sm:py-4 text-[15px] font-semibold text-white/85 underline-offset-4 transition hover:text-white hover:underline">{t("cta_work")}</a>
            </div>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-white/80 sm:mt-10 sm:justify-start sm:text-sm">
              {["trust1", "trust2", "trust3"].map((k) => (
                <li key={k} className="inline-flex items-center gap-2"><CircleCheck className="size-4 text-mint" />{t(k)}</li>
              ))}
            </ul>
          </div>
          <div className="absolute end-8 hidden items-center gap-3 lg:flex bottom-8 rounded-2xl border border-white/20 bg-white/10 p-3.5 pe-5 text-white shadow-xl backdrop-blur-xl lg:flex">
            <span className="flex size-11 items-center justify-center rounded-xl bg-white text-terra"><BadgeCheck className="size-6" /></span>
            <div><div className="text-sm font-bold">{t("float1_t")}</div><div className="text-xs text-white/70">{t("float1_d")}</div></div>
          </div>
          <div className="absolute end-8 top-8 hidden items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-3.5 pe-5 text-white shadow-xl backdrop-blur-xl lg:flex">
            <span className="flex size-11 items-center justify-center rounded-xl bg-white text-terra"><CalendarCheck className="size-6" /></span>
            <div className="text-sm font-bold">{t("float2_t")}</div>
          </div>
        </div>
      </section>

      {/* Trades marquee */}
      <section className="border-y border-ink/5 bg-white py-5" aria-hidden>
        <div dir="ltr" className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="animate-marquee flex shrink-0 gap-10 pe-10">
            {[...TRADES, ...TRADES].map((tr, i) => (
              <span key={i} className="inline-flex shrink-0 items-center gap-2.5 text-[15px] font-semibold text-ink/45">
                <TradeIcon trade={tr} className="size-5 text-terra/70" />{t("trade_" + tr)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services: photo cards (carousel on mobile, grid on desktop) */}
      <section id="services" className="scroll-mt-24 py-24">
        <div className="mx-auto max-w-6xl px-4">
          <Heading kicker={t("nav_services")} title={t("services_title")} sub={t("services_sub")} />
        </div>
        {([[TECH_TRADES, true, "tech_title"], [CRAFT_TRADES, false, "crafts_title"]] as const).map(([group, big, label]) => (
          <div key={label} className={big ? "mt-12" : "mt-14"}>
            <div className="mx-auto flex max-w-6xl items-center gap-3 px-4">
              <h3 className={`font-display font-bold text-ink ${big ? "text-2xl" : "text-xl text-ink/80"}`}>{t(label)}</h3>
              <span className="h-px flex-1 bg-ink/10" />
            </div>
            <div className={`no-scrollbar mx-auto mt-5 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 lg:grid lg:overflow-visible ${big ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {group.map((tr) => {
                // Pool & courtyard cleaning is the featured service: a wide banner on desktop
                const wide = tr === "pool";
                const img = tradePhotos.get(tr) ?? (tr === "renovation" ? tradePhotos.get("masonry") : undefined);
                return (
                  <article key={tr} className={`group relative isolate flex shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl text-white lg:w-auto ${big ? "aspect-[3/4] w-[80%] p-5 sm:w-[45%]" : "aspect-[4/5] w-[62%] p-4 sm:w-[36%]"} ${wide ? "lg:col-span-3 lg:aspect-auto lg:h-[560px] lg:p-8" : ""} ${tr === "renovation" ? "lg:aspect-auto" : ""}`}>
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/photo/${img}`} loading="lazy" decoding="async" alt={t("trade_" + tr)} style={{ objectPosition: tr === "painting" ? "50% 36%" : tr === "pool" ? "50% 58%" : undefined }} className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    ) : <div className="mesh grid-lines absolute inset-0 -z-20" />}
                    <div className="absolute inset-0 -z-10 bg-terra/30 mix-blend-multiply" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cedar/95 via-cedar/35 to-transparent" />
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md"><TradeIcon trade={tr} className="size-6" /></span>
                    <div>
                      <h3 className={`font-display font-bold leading-tight ${big ? "text-2xl" : "text-lg"} ${wide ? "lg:text-4xl" : ""}`}>{t("trade_" + tr)}</h3>
                      <p className={`mt-2 leading-relaxed text-white/80 ${big ? "text-sm" : "text-xs"} ${wide ? "lg:max-w-xl lg:text-base" : ""}`}>{t(`trade_${tr}_d`)}</p>
                      <a href="#contact" data-service={tr} className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-terra transition hover:bg-sand">
                        {t("cta_quote")}<ArrowRight className="size-4 rtl:-scale-x-100" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
        <p className="mt-4 text-center text-xs text-ink/40 lg:hidden">{t("swipe_hint")}</p>
      </section>

      {/* About + stats bento */}
      <section id="about" className="scroll-mt-24 px-4 pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
          <div className="relative min-h-96 overflow-hidden rounded-3xl lg:row-span-2">
            {about ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/photo/${about}`} loading="lazy" decoding="async" alt={t("about_title")} className="absolute inset-0 h-full w-full object-cover" />
            ) : <div className="mesh grid-lines absolute inset-0" />}
            {about && <div className="absolute inset-0 bg-terra/25 mix-blend-multiply" />}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/85 p-4 backdrop-blur-xl">
              <div className="flex items-center gap-3"><Gem className="size-5 text-terra" /><span className="text-sm font-bold">{t("why1_t")}</span></div>
              <p className="mt-1 text-xs text-ink/60">{t("why1_d")}</p>
            </div>
          </div>
          <div className="rounded-3xl bg-sand p-8 lg:col-span-2 sm:p-10">
            <p className="text-sm font-semibold text-terra">{t("about_kicker")}</p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight sm:text-[2.6rem]">{t("about_title")}</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink/65">{t("about_text")}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`min-w-0 rounded-3xl p-5 sm:p-6 ${i === 1 ? "bg-terra text-white" : "border border-ink/5 bg-white"}`}>
                <div className={`font-display font-extrabold ${t(`stat${i}_v`).length > 6 ? "text-[1.4rem] sm:text-4xl lg:text-2xl" : "text-4xl"}`}>{t(`stat${i}_v`)}</div>
                <div className={`mt-2 text-sm ${i === 1 ? "text-white/75" : "text-ink/55"}`}>{t(`stat${i}_l`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-cedar px-4 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <Heading light kicker={t("nav_about")} title={t("process_title")} />
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute inset-x-[12%] top-7 hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent lg:block" />
            {([[ClipboardList, 1], [MapPin, 2], [HardHat, 3], [FileText, 4]] as const).map(([Icon, i]) => (
              <li key={i} className="relative text-center">
                <span className="relative mx-auto flex size-14 items-center justify-center rounded-2xl bg-white text-terra shadow-lg">
                  <Icon className="size-6" />
                  <span className="absolute -end-2 -top-2 flex size-6 items-center justify-center rounded-full bg-mint text-[11px] font-bold text-cedar">{i}</span>
                </span>
                <h3 className="mt-6 text-lg font-bold">{t(`step${i}_t`)}</h3>
                <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed text-white/65">{t(`step${i}_d`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Portfolio */}
      <section id="work" className="scroll-mt-24 px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <Heading kicker={t("nav_work")} title={t("portfolio_title")} sub={t("portfolio_sub")} />
          {work.length === 0 ? <p className="mt-10 text-center text-ink/50">{t("portfolio_empty")}</p> : (
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {work.map((w) => {
                const single = w.after_id ?? w.gallery_id ?? w.before_id;
                return (
                  <article key={w.id} className={`group overflow-hidden rounded-3xl border border-ink/5 bg-white transition duration-300 hover:shadow-2xl hover:shadow-ink/10`}>
                    <div className="relative aspect-[16/11] overflow-hidden bg-sand">
                      {w.before_id && w.after_id ? (
                        <BeforeAfter before={`/photo/${w.before_id}`} after={`/photo/${w.after_id}`} beforeLabel={t("before")} afterLabel={t("after")} />
                      ) : single ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/photo/${single}`} loading="lazy" decoding="async" alt={w.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="mesh grid-lines flex h-full items-center justify-center text-white/70"><TradeIcon trade={w.trade} className="size-14" /></div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-terra"><TradeIcon trade={w.trade} className="size-3.5" />{t("trade_" + w.trade)}</span>
                        <span className="text-xs text-ink/40">{date(w.d, { month: "short", year: "numeric" })}</span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                      {w.neighborhood && <p className="mt-1 inline-flex items-center gap-1 text-sm text-ink/50"><MapPin className="size-3.5" />{w.neighborhood}, {t("city")}</p>}
                      {w.description && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/55">{w.description}</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA + contact */}
      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 px-4 pb-24">
        <div className="mx-auto max-w-3xl">
          <Heading kicker={t("faq_kicker")} title={t("faq_title")} />
          <div className="mt-10 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
            {FAQ_IDS.map((i) => (
              <details key={i} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  <h3 className="text-base">{t(`faq${i}_q`)}</h3>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sand text-terra transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{t(`faq${i}_a`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-4 pb-24">
        <div className="mesh grid-lines mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2.5rem] p-6 text-white sm:p-12 lg:grid-cols-2">
          <div className="relative isolate -m-2 flex min-h-[620px] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-6 ring-1 ring-white/10 sm:-m-4 sm:p-8">
            {contactPhoto && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photo/${contactPhoto}`} loading="lazy" decoding="async" alt={t("free_consult")} className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_40%]" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cedar via-cedar/15 via-50% to-cedar" />
              </>
            )}
            <div className="[text-shadow:0_2px_14px_rgba(0,0,0,0.55)]">
              <p className="text-sm font-semibold text-mint">{t("nav_contact")}</p>
              <h2 className="font-display mt-3 text-4xl font-extrabold leading-[1.1] sm:text-5xl">{t("contact_title")}</h2>
              <p className="mt-4 max-w-md text-white/70">{t("cta_band_sub")}</p>
            </div>
            <ul className="space-y-3">
              <li>
                <a href="tel:+212601439975" className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3.5 font-semibold text-terra transition hover:bg-sand">
                  <span className="flex items-center gap-2"><MessagesSquare className="size-5" />{t("free_consult")}</span>
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5 rtl:-scale-x-100" />
                </a>
              </li>
              {brand.phone && <ContactItem icon={<Phone className="size-5" />} label={t("call_us")} value={brand.phone} href={`tel:+${phoneDigits}`} ltr />}
              {brand.phone && <ContactItem icon={<MessageCircle className="size-5" />} label={t("whatsapp")} value={brand.phone} href={`https://wa.me/${phoneDigits}`} ltr />}
              {brand.email && <ContactItem icon={<Mail className="size-5" />} label={t("write_us")} value={brand.email} href={`mailto:${brand.email}`} ltr />}
              <ContactItem icon={<MapPin className="size-5" />} label={t("location")} value={t("location_v")} />
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-8">
            <h3 className="text-xl font-bold">{t("quote_title")}</h3>
            <p className="mb-6 mt-1 text-sm text-ink/55">{t("contact_sub")}</p>
            <QuoteForm t={DICTS[locale]} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink/5 px-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5"><LogoMark className="size-8 text-terra" /><span className="brand-name font-bold tracking-tight">{brand.name}</span></div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
            {nav.map(([href, k]) => <a key={href} href={href} className="hover:text-terra">{t(k)}</a>)}
          </nav>
        </div>
        <div className="mx-auto max-w-6xl border-t border-ink/5 py-6 text-xs text-ink/45">© {new Date().getFullYear()} {brand.name} — {t("city")}. {t("rights")}</div>
      </footer>
    </div>
  );
}

function Heading({ kicker, title, sub, light }: { kicker: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${light ? "bg-white/10 text-mint" : "bg-sand text-terra"}`}>{kicker}</span>
      <h2 className="font-display mt-4 text-3xl font-extrabold sm:text-5xl">{title}</h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-white/65" : "text-ink/55"}`}>{sub}</p>}
    </div>
  );
}

function ContactItem({ icon, label, value, href, ltr }: { icon: React.ReactNode; label: string; value: string; href?: string; ltr?: boolean }) {
  const body = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint backdrop-blur">{icon}</span>
      <span>
        <span className="block text-xs text-white/55">{label}</span>
        <span className="font-semibold" dir={ltr ? "ltr" : undefined}>{value}</span>
      </span>
    </>
  );
  return <li>{href ? <a href={href} className="flex items-center gap-4 rounded-2xl p-1 transition hover:bg-white/5">{body}</a> : <div className="flex items-center gap-4 p-1">{body}</div>}</li>;
}

const FAQ_IDS = [1, 2, 3, 4, 5, 6] as const;

// Structured data for search engines and AI answer engines (LocalBusiness + services + FAQ)
function jsonLd(brand: { name: string; phone?: string; email?: string }, t: (k: string) => string, locale: string, hero?: number) {
  const id = `${SITE_URL}/#business`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "Plumber", "Electrician", "HVACBusiness"],
        "@id": id,
        name: brand.name,
        url: SITE_URL,
        logo: `${SITE_URL}/apple-icon.png`,
        image: hero ? `${SITE_URL}/photo/${hero}` : `${SITE_URL}/opengraph-image.jpg`,
        description: t("hero_sub"),
        ...(brand.phone ? { telephone: brand.phone } : {}),
        ...(brand.email ? { email: brand.email } : {}),
        address: { "@type": "PostalAddress", streetAddress: "Massira 3", addressLocality: "Marrakech", postalCode: "40000", addressRegion: "Marrakech-Safi", addressCountry: "MA" },
        areaServed: { "@type": "City", name: "Marrakech" },
        knowsLanguage: ["ar", "fr", "en", "es"],
        keywords: KEYWORDS.join(", "),
        knowsAbout: [...TOPICS.fr, ...TOPICS.ar, ...TOPICS.en, ...TOPICS.es],
        alternateName: ["Ste Bouadi", "Bouadi", "STE BOUADI Marrakech"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t("services_title"),
          itemListElement: TRADES.map((tr) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t("trade_" + tr), description: t(`trade_${tr}_d`), areaServed: "Marrakech", provider: { "@id": id } } })),
        },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: brand.name, inLanguage: locale, publisher: { "@id": id } },
      {
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: FAQ_IDS.map((i) => ({ "@type": "Question", name: t(`faq${i}_q`), acceptedAnswer: { "@type": "Answer", text: t(`faq${i}_a`) } })),
      },
    ],
  };
}

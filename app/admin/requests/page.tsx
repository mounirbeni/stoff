import { Check, Mail, MapPin, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { markRequest } from "@/lib/actions";
import { intlPhone } from "@/lib/phone";
import Badge from "@/components/Badge";

export default async function Requests() {
  const { t, date } = await getT();
  const rows = await db()`SELECT *, created_at::text AS d, preferred_date::text AS pd FROM requests ORDER BY status='new' DESC, created_at DESC LIMIT 200`;
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">{t("nav_requests")}</h1>
      {rows.length === 0 ? <p className="card text-ink/50">{t("no_requests")}</p> : rows.map((r) => {
        const phone = intlPhone(r.phone);
        const isNew = r.status === "new";
        return (
          <article key={r.id} className={`card space-y-4 ${isNew ? "ring-2 ring-terra/20" : "bg-sand/60"}`}>
            <header className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-lg font-bold">{r.name}</div>
                <div className="text-xs text-ink/50">{date(r.d)}</div>
              </div>
              <Badge kind={r.status}>{isNew ? t("new_req") : t("handled")}</Badge>
            </header>

            {(r.service || r.urgency) && (
              <div className="flex flex-wrap gap-2 text-sm font-semibold">
                {r.service && <span className="rounded-full bg-terra/10 px-3 py-1 text-terra">{r.service === "other" ? t("svc_other") : t("trade_" + r.service)}</span>}
                {r.urgency && <span className={`rounded-full px-3 py-1 ${r.urgency === "urgent" ? "bg-red-50 text-red-700" : "bg-sand text-ink/70"}`}>{t("urg_" + r.urgency)}</span>}
                {r.pd && <span className="rounded-full bg-sand px-3 py-1 text-ink/70">{t("f_date")}: {date(r.pd)}</span>}
              </div>
            )}

            <dl className="grid gap-3 text-sm sm:grid-cols-3">
              <Field label={t("phone")} value={r.phone} ltr />
              <Field label={t("f_category")} value={r.category ? t("cat_" + r.category) : null} />
              <Field label={t("f_place_name")} value={r.riad} />
              <Field label={t("f_neighborhood")} value={r.neighborhood} />
              <Field label={t("f_address")} value={r.address} wide />
              <Field label={t("email")} value={r.email} ltr />
            </dl>

            <div className="rounded-2xl bg-white p-4 ring-1 ring-ink/5">
              <div className="text-xs font-semibold uppercase tracking-wider text-terra">{t("req_need")}</div>
              <p dir="auto" className="mt-1 whitespace-pre-line">{r.message || "—"}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {phone && <a href={`tel:+${phone}`} className="btn"><Phone className="size-4" />{t("phone")}</a>}
              {phone && <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" className="btn-ghost"><MessageCircle className="size-4" />WhatsApp</a>}
              {r.address && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([r.address, r.neighborhood, "Marrakech"].filter(Boolean).join(", "))}`} target="_blank" rel="noreferrer" className="btn-ghost"><MapPin className="size-4" />{t("f_address")}</a>}
              {r.email && <a href={`mailto:${r.email}`} className="btn-ghost"><Mail className="size-4" />{t("email")}</a>}
              <form action={markRequest} className="ms-auto">
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="status" value={isNew ? "handled" : "new"} />
                <button className="btn-ghost">{isNew ? <><Check className="size-4" />{t("mark_handled")}</> : <><RotateCcw className="size-4" />{t("req_reopen")}</>}</button>
              </form>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Field({ label, value, ltr, wide }: { label: string; value?: string | null; ltr?: boolean; wide?: boolean }) {
  return (
    <div className={`rounded-xl border border-ink/10 bg-white px-3 py-2 ${wide ? "sm:col-span-2" : ""}`}>
      <dt className="text-xs text-ink/50">{label}</dt>
      <dd dir={ltr ? "ltr" : undefined} className={`mt-0.5 break-words font-semibold ${ltr ? "rtl:text-right" : ""}`}>{value || "—"}</dd>
    </div>
  );
}

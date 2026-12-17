import { Building2, Check, Mail, MessageCircle } from "lucide-react";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { markRequest, requestToRiad } from "@/lib/actions";
import Badge from "@/components/Badge";

export default async function Requests() {
  const { t, date } = await getT();
  const rows = await db()`SELECT *, created_at::text AS d FROM requests ORDER BY status='new' DESC, created_at DESC LIMIT 200`;
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-bold">{t("nav_requests")}</h1>
      {rows.length === 0 ? <p className="card text-ink/50">{t("no_requests")}</p> : rows.map((r) => {
        const phone = r.phone?.replace(/\D/g, "");
        return (
          <div key={r.id} className={`card ${r.status === "handled" ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-bold">{r.name}{r.riad ? ` — ${r.riad}` : ""}</div>
                <div className="text-xs text-ink/50">{date(r.d)} {r.phone && <span dir="ltr">· {r.phone}</span>} {r.email && `· ${r.email}`}</div>
              </div>
              <Badge kind={r.status}>{r.status === "new" ? t("new_req") : t("handled")}</Badge>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm">{r.message}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {phone && <a href={`https://wa.me/${phone}`} className="btn-ghost"><MessageCircle className="size-4" />WhatsApp</a>}
              {r.email && <a href={`mailto:${r.email}`} className="btn-ghost"><Mail className="size-4" />{t("email")}</a>}
              {r.status === "new" && (<>
                <form action={requestToRiad}><input type="hidden" name="id" value={r.id} /><button className="btn-ghost"><Building2 className="size-4" />{t("create_riad")}</button></form>
                <form action={markRequest}><input type="hidden" name="id" value={r.id} /><button className="btn-ghost"><Check className="size-4" />{t("mark_handled")}</button></form>
              </>)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { memberMap } from "@/lib/queries";
import { todayISO } from "@/lib/dates";
import Badge from "@/components/Badge";

export default async function Dashboard() {
  const { t, money } = await getT();
  const today = todayISO();
  const sql = db();
  const [k] = await sql`SELECT
    (SELECT COUNT(*)::int FROM jobs WHERE status IN ('pending','in_progress')) AS open,
    (SELECT COUNT(*)::int FROM jobs WHERE status='done' AND date_trunc('month', scheduled_date) = date_trunc('month', ${today}::date)) AS done_month,
    (SELECT COALESCE(SUM(paid_amount),0) FROM invoices WHERE date_trunc('month', issue_date) = date_trunc('month', ${today}::date)) AS paid_month,
    (SELECT COALESCE(SUM(t.total - inv.paid_amount),0) FROM invoices inv,
       LATERAL (SELECT COALESCE(SUM((i->>'qty')::numeric*(i->>'price')::numeric),0) AS total FROM jsonb_array_elements(inv.items) i) t
     WHERE inv.status <> 'draft' AND inv.number NOT LIKE 'DV-%') AS unpaid`;
  const jobs = await sql`SELECT j.id, j.title, j.status, j.priority, j.member_ids, r.name AS riad FROM jobs j
    LEFT JOIN riads r ON r.id=j.riad_id WHERE j.scheduled_date=${today}::date ORDER BY j.priority='high' DESC, j.id`;
  const reqs = await sql`SELECT id, name, riad, message FROM requests WHERE status='new' ORDER BY created_at DESC LIMIT 5`;
  const members = await memberMap();

  const kpis = [
    [t("kpi_open_jobs"), k.open], [t("kpi_done_month"), k.done_month],
    [t("kpi_revenue_month"), money(k.paid_month)], [t("kpi_unpaid"), money(k.unpaid)],
  ];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">{t("nav_dashboard")}</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map(([label, v]) => (
          <div key={String(label)} className="card">
            <div className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</div>
            <div className="mt-2 text-2xl font-bold text-terra-dark">{v}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card">
          <h2 className="mb-3 font-bold">{t("today_jobs")}</h2>
          {jobs.length === 0 ? <p className="text-sm text-ink/50">{t("nothing_today")}</p> : (
            <ul className="divide-y divide-sand">
              {jobs.map((j) => (
                <li key={j.id} className="flex items-start justify-between gap-3 py-2">
                  <div>
                    <Link href={`/admin/jobs/${j.id}`} className="font-semibold hover:text-terra">{j.title}</Link>
                    <div className="text-xs text-ink/50">{j.riad ?? "—"} · {j.member_ids.map((m: number) => members.get(m)).filter(Boolean).join(", ")}</div>
                  </div>
                  <div className="flex gap-1">{j.priority === "high" && <Badge kind="high">{t("priority_high")}</Badge>}<Badge kind={j.status}>{t("status_" + j.status)}</Badge></div>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card">
          <h2 className="mb-3 font-bold">{t("recent_requests")}</h2>
          {reqs.length === 0 ? <p className="text-sm text-ink/50">{t("no_requests")}</p> : (
            <ul className="divide-y divide-sand">
              {reqs.map((r) => (
                <li key={r.id} className="py-2">
                  <Link href="/admin/requests" className="font-semibold hover:text-terra">{r.name}{r.riad ? ` — ${r.riad}` : ""}</Link>
                  <p className="line-clamp-2 text-xs text-ink/60">{r.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

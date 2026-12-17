import { Check, Play } from "lucide-react";
import Link from "next/link";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { JOB_STATUSES } from "@/lib/dict";
import { memberMap } from "@/lib/queries";
import { setJobStatus } from "@/lib/actions";
import Badge from "@/components/Badge";
import PageHeader from "@/components/PageHeader";

export default async function Jobs({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { t, date, money } = await getT();
  const sp = await searchParams;
  const status = (JOB_STATUSES as readonly string[]).includes(sp.status ?? "") ? sp.status! : null;
  const jobs = await db()`SELECT j.*, j.scheduled_date::text AS d, r.name AS riad FROM jobs j LEFT JOIN riads r ON r.id=j.riad_id
    WHERE (${status}::text IS NULL OR j.status=${status})
    ORDER BY (j.status IN ('done','cancelled')), j.scheduled_date NULLS LAST, j.id DESC`;
  const members = await memberMap();
  return (
    <div>
      <PageHeader title={t("nav_jobs")} action={{ href: "/admin/jobs/new", label: t("new_job") }} />
      <div className="mb-4 flex flex-wrap gap-2">
        {[null, ...JOB_STATUSES].map((s) => (
          <Link key={s ?? "all"} href={s ? `/admin/jobs?status=${s}` : "/admin/jobs"}
            className={`rounded-full px-3 py-1 text-sm ${s === status ? "bg-terra text-white" : "bg-white hover:bg-sand-dark"}`}>
            {s ? t("status_" + s) : t("all")}
          </Link>
        ))}
      </div>
      {jobs.length === 0 ? <p className="card text-ink/50">{t("no_jobs")}</p> : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead><tr><th>{t("title")}</th><th>{t("riad")}</th><th>{t("date")}</th><th>{t("assigned")}</th><th>{t("price")}</th><th>{t("status")}</th></tr></thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j.id}>
                  <td><Link href={`/admin/jobs/${j.id}`} className="font-semibold hover:text-terra">{j.title}</Link>
                    <div className="text-xs text-ink/50">{t("trade_" + j.trade)} {j.priority === "high" && <Badge kind="high">{t("priority_high")}</Badge>}</div></td>
                  <td>{j.riad ? <Link href={`/admin/riads/${j.riad_id}`} className="hover:text-terra">{j.riad}</Link> : "—"}</td>
                  <td className="whitespace-nowrap">{date(j.d)}</td>
                  <td className="text-xs">{j.member_ids.map((m: number) => members.get(m)).filter(Boolean).join(", ") || "—"}</td>
                  <td className="whitespace-nowrap">{money(j.price)}</td>
                  <td>
                    <form action={setJobStatus} className="flex items-center gap-1">
                      <input type="hidden" name="id" value={j.id} />
                      <Badge kind={j.status}>{t("status_" + j.status)}</Badge>
                      {j.status === "pending" && <button name="status" value="in_progress" className="btn-ghost px-2 py-0.5 text-xs" aria-label="start"><Play className="size-3" /></button>}
                      {j.status === "in_progress" && <button name="status" value="done" className="btn-ghost px-2 py-0.5 text-xs" aria-label="done"><Check className="size-3" /></button>}
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

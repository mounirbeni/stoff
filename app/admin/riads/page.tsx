import { Building2 } from "lucide-react";
import Link from "next/link";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import PageHeader from "@/components/PageHeader";

export default async function Riads() {
  const { t } = await getT();
  const riads = await db()`SELECT r.*, (SELECT COUNT(*)::int FROM jobs WHERE riad_id=r.id) AS jobs,
    (SELECT COUNT(*)::int FROM invoices WHERE riad_id=r.id AND number NOT LIKE 'DV-%') AS invoices,
    (SELECT COUNT(*)::int FROM invoices WHERE riad_id=r.id AND number LIKE 'DV-%') AS quotes FROM riads r ORDER BY r.name`;
  return (
    <div>
      <PageHeader title={t("nav_riads")} action={{ href: "/admin/riads/new", label: t("new_riad") }} />
      {riads.length === 0 ? <p className="card text-ink/50">{t("no_riads")}</p> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {riads.map((r) => (
            <Link key={r.id} href={`/admin/riads/${r.id}`} className="card block transition hover:border-terra">
              <div className="flex items-center gap-2 font-bold"><Building2 className="size-4 text-terra" />{r.name}</div>
              <div className="text-sm text-ink/60">{r.neighborhood ?? "—"}</div>
              <div className="mt-2 text-sm">{r.contact_name} {r.phone && <span dir="ltr">· {r.phone}</span>}</div>
              <div className="mt-3 flex gap-4 text-xs text-ink/50"><span>{t("jobs_count")}: {r.jobs}</span><span>{t("nav_quotes")}: {r.quotes}</span><span>{t("invoices_count")}: {r.invoices}</span></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

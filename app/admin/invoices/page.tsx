import Link from "next/link";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { invoiceTotalSQL } from "@/lib/queries";
import Badge from "@/components/Badge";
import PageHeader from "@/components/PageHeader";

export default async function Invoices() {
  const { t, date, money } = await getT();
  const rows = await db().query(`SELECT inv.id, inv.number, inv.status, inv.issue_date::text AS d, inv.due_date::text AS due,
    inv.paid_amount, r.name AS riad, ${invoiceTotalSQL} AS total FROM invoices inv LEFT JOIN riads r ON r.id=inv.riad_id ORDER BY inv.id DESC`);
  return (
    <div>
      <PageHeader title={t("nav_invoices")} action={{ href: "/admin/invoices/new", label: t("new_invoice") }} />
      {rows.length === 0 ? <p className="card text-ink/50">{t("no_invoices")}</p> : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead><tr><th>{t("invoice_no")}</th><th>{t("riad")}</th><th>{t("issue_date")}</th><th>{t("total")}</th><th>{t("balance")}</th><th>{t("status")}</th></tr></thead>
            <tbody>
              {rows.map((i) => {
                const bal = Number(i.total) - Number(i.paid_amount);
                return (
                  <tr key={i.id}>
                    <td><Link href={`/admin/invoices/${i.id}`} className="font-semibold hover:text-terra">{i.number}</Link></td>
                    <td>{i.riad ?? "—"}</td><td className="whitespace-nowrap">{date(i.d)}</td>
                    <td className="whitespace-nowrap">{money(i.total)}</td>
                    <td className={`whitespace-nowrap ${bal > 0 && i.status !== "draft" ? "font-semibold text-red-700" : ""}`}>{money(bal)}</td>
                    <td><Badge kind={i.status}>{t("inv_" + i.status)}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

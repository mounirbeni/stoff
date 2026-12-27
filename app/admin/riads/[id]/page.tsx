import { MessageCircle, Phone } from "lucide-react";
import { intlPhone } from "@/lib/phone";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { deleteRiad } from "@/lib/actions";
import { billingPath, invoiceTotalSQL, isQuoteNumber } from "@/lib/queries";
import RiadForm from "@/components/RiadForm";
import Badge from "@/components/Badge";
import PageHeader from "@/components/PageHeader";
import { ConfirmButton } from "@/components/ClientBits";

export default async function RiadPage({ params }: { params: Promise<{ id: string }> }) {
  const { t, date, money } = await getT();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const sql = db();
  const [riad] = await sql`SELECT * FROM riads WHERE id=${id}`;
  if (!riad) notFound();
  const jobs = await sql`SELECT id, title, trade, status, price, scheduled_date::text AS d FROM jobs WHERE riad_id=${id} ORDER BY scheduled_date DESC NULLS FIRST, id DESC`;
  const docs = await sql.query(`SELECT id, number, status, issue_date::text AS d, paid_amount, ${invoiceTotalSQL} AS total FROM invoices WHERE riad_id=$1 ORDER BY id DESC`, [id]);
  const quotes = docs.filter((d) => isQuoteNumber(d.number)), invoices = docs.filter((d) => !isQuoteNumber(d.number));
  const phone = intlPhone(riad.phone);
  return (
    <div className="space-y-6">
      <PageHeader title={riad.name} />
      {phone && (
        <div className="flex flex-wrap gap-2">
          <a href={`tel:+${phone}`} className="btn-ghost"><Phone className="size-4" />{riad.phone}</a>
          <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" className="btn-ghost"><MessageCircle className="size-4" />WhatsApp</a>
        </div>
      )}
      <RiadForm riad={riad} />
      <section className="card">
        <div className="mb-3 flex items-center justify-between"><h2 className="font-bold">{t("riad_history")}</h2>
          <Link href={`/admin/jobs/new?riad=${id}`} className="btn-ghost">+ {t("new_job")}</Link></div>
        {jobs.length === 0 ? <p className="text-sm text-ink/50">{t("no_jobs")}</p> : (
          <table className="table"><tbody>
            {jobs.map((j) => (
              <tr key={j.id}><td className="whitespace-nowrap">{date(j.d)}</td>
                <td><Link href={`/admin/jobs/${j.id}`} className="font-semibold hover:text-terra">{j.title}</Link><div className="text-xs text-ink/50">{t("trade_" + j.trade)}</div></td>
                <td>{money(j.price)}</td><td><Badge kind={j.status}>{t("status_" + j.status)}</Badge></td></tr>
            ))}
          </tbody></table>
        )}
      </section>
      {([["quote", quotes], ["invoice", invoices]] as const).map(([kind, rows]) => (
      <section key={kind} className="card">
        <div className="mb-3 flex items-center justify-between"><h2 className="font-bold">{t(kind === "quote" ? "nav_quotes" : "nav_invoices")}</h2>
          <Link href={`${billingPath(kind)}/new?riad=${id}`} className="btn-ghost">+ {t(kind === "quote" ? "new_quote" : "new_invoice")}</Link></div>
        {rows.length === 0 ? <p className="text-sm text-ink/50">{t(kind === "quote" ? "no_quotes" : "no_invoices")}</p> : (
          <table className="table"><tbody>
            {rows.map((i) => (
              <tr key={i.id}><td><Link href={`${billingPath(kind)}/${i.id}`} className="font-semibold hover:text-terra">{i.number}</Link></td>
                <td>{date(i.d)}</td><td>{money(i.total)}</td><td><Badge kind={i.status}>{t((kind === "quote" ? "quote_" : "inv_") + i.status)}</Badge></td></tr>
            ))}
          </tbody></table>
        )}
      </section>
      ))}
      <form action={deleteRiad}><input type="hidden" name="id" value={id} /><ConfirmButton label={t("delete")} message={t("delete") + " ?"} /></form>
    </div>
  );
}

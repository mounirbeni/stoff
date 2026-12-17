import { ArrowLeft, Check, CircleCheck, Send } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { brand } from "@/lib/brand";
import { deleteInvoice, recordPayment, updateInvoiceStatus } from "@/lib/actions";
import Badge from "@/components/Badge";
import { ConfirmButton, PrintButton } from "@/components/ClientBits";

type Item = { desc: string; qty: number; price: number };

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { t, date, money } = await getT();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [inv] = await db()`SELECT inv.*, inv.issue_date::text AS d, inv.due_date::text AS due, r.name AS riad, r.address, r.neighborhood,
    r.contact_name, r.phone, r.email, j.title AS job FROM invoices inv LEFT JOIN riads r ON r.id=inv.riad_id LEFT JOIN jobs j ON j.id=inv.job_id WHERE inv.id=${id}`;
  if (!inv) notFound();
  const items = inv.items as Item[];
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  const bal = total - Number(inv.paid_amount);
  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center gap-2">
        <Link href="/admin/invoices" className="btn-ghost"><ArrowLeft className="size-4 rtl:rotate-180" />{t("back")}</Link>
        <PrintButton label={t("print")} />
        <form action={updateInvoiceStatus} className="flex gap-2">
          <input type="hidden" name="id" value={inv.id} />
          {inv.status === "draft" && <button name="status" value="sent" className="btn-ghost"><Send className="size-4" />{t("mark_sent")}</button>}
          {inv.status !== "paid" && <button name="status" value="paid" className="btn-ghost"><CircleCheck className="size-4" />{t("mark_paid")}</button>}
        </form>
        <form key={String(inv.paid_amount)} action={recordPayment} className="flex items-center gap-2">
          <input type="hidden" name="id" value={inv.id} />
          <input name="paid_amount" defaultValue={Number(inv.paid_amount)} inputMode="decimal" className="input !w-28" aria-label={t("paid_amount")} />
          <button className="btn-ghost whitespace-nowrap"><Check className="size-4" />{t("paid_amount")}</button>
        </form>
      </div>

      <article className="card mx-auto max-w-3xl p-8 sm:p-10">
        <header className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b-4 border-terra pb-6">
          <div>
            <div className="font-display text-2xl font-bold text-terra-dark">{brand.name}</div>
            <div className="text-sm text-ink/60">Marrakech, Maroc</div>
            {brand.phone && <div className="text-sm text-ink/60" dir="ltr">{brand.phone}</div>}
            {brand.email && <div className="text-sm text-ink/60">{brand.email}</div>}
          </div>
          <div className="text-end">
            <div className="text-xl font-bold uppercase tracking-wide">{t("invoice")}</div>
            <div className="font-mono text-sm">{inv.number}</div>
            <div className="mt-1"><Badge kind={inv.status}>{t("inv_" + inv.status)}</Badge></div>
          </div>
        </header>
        <div className="mb-8 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="label">{t("bill_to")}</div>
            <div className="font-semibold">{inv.riad ?? "—"}</div>
            {inv.contact_name && <div className="text-sm">{inv.contact_name}</div>}
            {(inv.address || inv.neighborhood) && <div className="text-sm text-ink/60">{[inv.address, inv.neighborhood].filter(Boolean).join(", ")}</div>}
            {inv.phone && <div className="text-sm text-ink/60" dir="ltr">{inv.phone}</div>}
          </div>
          <div className="text-sm sm:text-end">
            <div><span className="text-ink/50">{t("issue_date")}:</span> {date(inv.d)}</div>
            {inv.due && <div><span className="text-ink/50">{t("due_date")}:</span> {date(inv.due)}</div>}
            {inv.job && <div><span className="text-ink/50">{t("linked_job")}:</span> {inv.job}</div>}
          </div>
        </div>
        <table className="table">
          <thead><tr><th>{t("description")}</th><th className="text-end">{t("qty")}</th><th className="text-end">{t("unit_price")}</th><th className="text-end">{t("total")}</th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}><td>{it.desc}</td><td className="text-end">{it.qty}</td><td className="whitespace-nowrap text-end">{money(it.price)}</td><td className="whitespace-nowrap text-end">{money(it.qty * it.price)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="ms-auto mt-6 w-full max-w-xs space-y-1 text-sm">
          <div className="flex justify-between text-base font-bold"><span>{t("total")}</span><span>{money(total)}</span></div>
          <div className="flex justify-between text-ink/60"><span>{t("paid_amount")}</span><span>{money(inv.paid_amount)}</span></div>
          <div className="flex justify-between border-t border-sand-dark pt-1 font-semibold"><span>{t("balance")}</span><span>{money(bal)}</span></div>
        </div>
        {inv.notes && <p className="mt-8 whitespace-pre-line text-sm text-ink/70">{inv.notes}</p>}
        <p className="mt-10 text-center text-sm italic text-ink/50">{t("thanks_invoice")}</p>
      </article>

      <form action={deleteInvoice} className="no-print"><input type="hidden" name="id" value={inv.id} /><ConfirmButton label={t("delete")} message={t("delete") + " ?"} /></form>
    </div>
  );
}

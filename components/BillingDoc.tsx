import { ArrowLeft, Check, CircleCheck, Send, Wrench } from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { brand } from "@/lib/brand";
import { billingPath, isQuoteNumber, type BillingKind } from "@/lib/queries";
import { deleteInvoice, recordPayment, updateInvoiceStatus } from "@/lib/actions";
import Badge from "@/components/Badge";
import { LogoMark } from "@/components/Logo";
import { ConfirmButton, PrintButton } from "@/components/ClientBits";

type Item = { desc: string; qty: number; price: number };

/** One invoice or one quote. A document opened in the wrong section is sent to its own. */
export default async function BillingDoc({ kind, params }: { kind: BillingKind; params: Promise<{ id: string }> }) {
  const { t, date, money } = await getT();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [inv] = await db()`SELECT inv.*, inv.issue_date::text AS d, inv.due_date::text AS due, r.name AS riad, r.address, r.neighborhood,
    r.contact_name, r.phone, r.email, j.title AS job FROM invoices inv LEFT JOIN riads r ON r.id=inv.riad_id LEFT JOIN jobs j ON j.id=inv.job_id WHERE inv.id=${id}`;
  if (!inv) notFound();
  const isQuote = isQuoteNumber(inv.number);
  if (isQuote !== (kind === "quote")) redirect(`${billingPath(isQuote ? "quote" : "invoice")}/${id}`);
  const items = inv.items as Item[];
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  const bal = total - Number(inv.paid_amount);
  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center gap-2">
        <Link href={billingPath(kind)} className="btn-ghost"><ArrowLeft className="size-4 rtl:rotate-180" />{t("back")}</Link>
        <PrintButton label={t("print")} />
        <form action={updateInvoiceStatus} className="flex gap-2">
          <input type="hidden" name="id" value={inv.id} />
          {inv.status === "draft" && <button name="status" value="sent" className="btn-ghost"><Send className="size-4" />{t(isQuote ? "mark_quote_sent" : "mark_sent")}</button>}
          {!isQuote && inv.status !== "paid" && <button name="status" value="paid" className="btn-ghost"><CircleCheck className="size-4" />{t("mark_paid")}</button>}
        </form>
        {!isQuote && <form key={String(inv.paid_amount)} action={recordPayment} className="flex items-center gap-2">
          <input type="hidden" name="id" value={inv.id} />
          <input name="paid_amount" defaultValue={Number(inv.paid_amount)} inputMode="decimal" className="input !w-28" aria-label={t("paid_amount")} />
          <button className="btn-ghost whitespace-nowrap"><Check className="size-4" />{t("paid_amount")}</button>
        </form>}
      </div>

      <article className="invoice-doc mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
        <header className="zellige relative flex flex-wrap items-start justify-between gap-6 p-8 text-white sm:p-10">
          <div className="flex items-center gap-3">
            <LogoMark className="size-12 text-white/15" />
            <div>
              <div className="font-display brand-name text-xl font-bold">{brand.name}</div>
              <div className="text-sm text-white/70">Marrakech, Maroc</div>
            </div>
          </div>
          <div className="text-end">
            <div className="font-display text-3xl font-bold uppercase tracking-wider">{t(isQuote ? "quote_doc" : "invoice")}</div>
            <div className="mt-1 font-mono text-sm text-white/80">{inv.number}</div>
          </div>
        </header>

        <div className="p-8 sm:p-10">
          <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl bg-sand p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-terra">{t(isQuote ? "client" : "bill_to")}</div>
              <div className="mt-2 font-display text-lg font-bold">{inv.riad ?? "—"}</div>
              {inv.contact_name && <div className="text-sm">{inv.contact_name}</div>}
              {(inv.address || inv.neighborhood) && <div dir="auto" className="text-sm text-ink/60">{[inv.address, inv.neighborhood].filter(Boolean).join(", ")}</div>}
              {inv.phone && <div className="text-sm text-ink/60" dir="ltr">{inv.phone}</div>}
              {inv.email && <div className="text-sm text-ink/60">{inv.email}</div>}
            </div>
            <dl className="grid content-start gap-3 rounded-2xl border border-ink/10 p-5 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-ink/50">{t("invoice_no")}</dt><dd className="font-mono font-semibold">{inv.number}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink/50">{t("issue_date")}</dt><dd className="font-semibold">{date(inv.d)}</dd></div>
              {inv.due && <div className="flex justify-between gap-3"><dt className="text-ink/50">{t(isQuote ? "valid_until" : "due_date")}</dt><dd className="font-semibold">{date(inv.due)}</dd></div>}
              <div className="flex items-center justify-between gap-3"><dt className="text-ink/50">{t("status")}</dt><dd><Badge kind={inv.status}>{t((isQuote ? "quote_" : "inv_") + inv.status)}</Badge></dd></div>
            </dl>
          </div>

          {inv.job && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-ink/10 px-4 py-3 text-sm">
              <Wrench className="size-4 text-terra" /><span className="text-ink/50">{t("linked_job")}:</span><span className="font-semibold">{inv.job}</span>
            </div>
          )}

          <div className="mt-8 overflow-hidden rounded-2xl border border-ink/10">
            <table className="w-full text-sm">
              <thead className="bg-cedar text-white">
                <tr>
                  <th className="w-10 px-4 py-3 text-start font-semibold">#</th>
                  <th className="px-4 py-3 text-start font-semibold">{t("description")}</th>
                  <th className="px-4 py-3 text-end font-semibold">{t("qty")}</th>
                  <th className="px-4 py-3 text-end font-semibold">{t("unit_price")}</th>
                  <th className="px-4 py-3 text-end font-semibold">{t("total")}</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={i} className="border-t border-ink/5 even:bg-sand/60">
                    <td className="px-4 py-3 text-ink/40">{i + 1}</td>
                    <td dir="auto" className="px-4 py-3 text-start font-medium">{it.desc}</td>
                    <td className="px-4 py-3 text-end">{it.qty}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-end">{money(it.price)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-end font-semibold">{money(it.qty * it.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="flex-1">
              {inv.status === "paid" && (
                <div className="inline-flex -rotate-6 items-center gap-2 rounded-xl border-2 border-terra px-4 py-2 font-display text-lg font-bold uppercase tracking-widest text-terra">
                  <CircleCheck className="size-5" />{t("inv_paid")}
                </div>
              )}
            </div>
            <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-ink/10 text-sm">
              {!isQuote && <><div className="flex justify-between px-5 py-3"><span className="text-ink/60">{t("total")}</span><span className="font-semibold">{money(total)}</span></div>
              <div className="flex justify-between border-t border-ink/5 px-5 py-3"><span className="text-ink/60">{t("paid_amount")}</span><span className="font-semibold">{money(inv.paid_amount)}</span></div></>}
              <div className="flex justify-between bg-terra px-5 py-4 text-base font-bold text-white"><span>{t(isQuote ? "total" : "balance")}</span><span>{money(bal)}</span></div>
            </div>
          </div>

          {inv.notes && (
            <div className="mt-8 rounded-2xl bg-sand p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-terra">{t("notes")}</div>
              <p dir="auto" className="mt-2 whitespace-pre-line text-sm text-ink/70">{inv.notes}</p>
            </div>
          )}
        </div>

        {!isQuote && <footer className="border-t border-ink/5 px-8 py-6 text-center sm:px-10">
          <p className="font-display font-semibold text-terra">{t("thanks_invoice")}</p>
          <p className="mt-1 flex flex-wrap justify-center gap-x-4 text-xs text-ink/50">
            <span>{brand.name} · Marrakech</span>
            {brand.phone && <span dir="ltr">{brand.phone}</span>}
            {brand.email && <span>{brand.email}</span>}
          </p>
        </footer>}
      </article>

      <form action={deleteInvoice} className="no-print"><input type="hidden" name="id" value={inv.id} /><ConfirmButton label={t("delete")} message={t("delete") + " ?"} /></form>
    </div>
  );
}

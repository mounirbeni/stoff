import { getT } from "@/lib/i18n";
import { db, type Row } from "@/lib/db";
import { addDays, todayISO } from "@/lib/dates";
import { createInvoice } from "@/lib/actions";
import PageHeader from "@/components/PageHeader";

export default async function NewInvoice({ searchParams }: { searchParams: Promise<{ riad?: string; job?: string }> }) {
  const { t } = await getT();
  const sp = await searchParams;
  const sql = db();
  const riads = await sql`SELECT id, name FROM riads ORDER BY name`;
  const jobs = await sql`SELECT j.id, j.title, r.name AS riad FROM jobs j LEFT JOIN riads r ON r.id=j.riad_id ORDER BY j.id DESC LIMIT 200`;
  let job: Row | undefined;
  if (sp.job && /^\d+$/.test(sp.job)) [job] = await sql`SELECT * FROM jobs WHERE id=${Number(sp.job)}`;
  const riadId = String(job?.riad_id ?? (sp.riad && /^\d+$/.test(sp.riad) ? sp.riad : ""));
  const today = todayISO();
  const lines = Array.from({ length: 6 }, (_, i) => (i === 0 && job ? { desc: job.title, qty: 1, price: Number(job.price) } : { desc: "", qty: 1, price: "" }));
  return (
    <div>
      <PageHeader title={t("new_invoice")} />
      <form action={createInvoice} className="card space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">{t("bill_to")}</label>
            <select name="riad_id" defaultValue={riadId} className="input"><option value="">—</option>
              {riads.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div>
          <div><label className="label">{t("linked_job")}</label>
            <select name="job_id" defaultValue={job ? String(job.id) : ""} className="input"><option value="">—</option>
              {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}{j.riad ? ` — ${j.riad}` : ""}</option>)}</select></div>
          <div><label className="label">{t("issue_date")}</label><input type="date" name="issue_date" defaultValue={today} className="input" /></div>
          <div><label className="label">{t("due_date")}</label><input type="date" name="due_date" defaultValue={addDays(today, 15)} className="input" /></div>
        </div>
        <div>
          <label className="label">{t("items")}</label>
          <div className="space-y-2">
            {lines.map((l, i) => (
              <div key={i} className="grid grid-cols-[1fr_70px_110px] gap-2">
                <input name="item_desc" defaultValue={l.desc} placeholder={t("description")} className="input" />
                <input name="item_qty" defaultValue={l.qty} inputMode="decimal" className="input" aria-label={t("qty")} />
                <input name="item_price" defaultValue={l.price} inputMode="decimal" placeholder={t("unit_price")} className="input" />
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-ink/50">{t("line_hint")}</p>
        </div>
        <div><label className="label">{t("notes")}</label><textarea name="notes" rows={2} className="input" /></div>
        <button className="btn">{t("save")}</button>
      </form>
    </div>
  );
}

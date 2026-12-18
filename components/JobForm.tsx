import { saveJob } from "@/lib/actions";
import { db, type Row } from "@/lib/db";
import { JOB_STATUSES, PRIORITIES, TRADES } from "@/lib/dict";
import { getT } from "@/lib/i18n";

export default async function JobForm({ job, defaults = {} }: { job?: Row; defaults?: Record<string, string> }) {
  const { t } = await getT();
  const riads = await db()`SELECT id, name FROM riads ORDER BY name`;
  const members = await db()`SELECT id, name, trade FROM members WHERE active OR id = ANY(${job?.member_ids ?? []}::int[]) ORDER BY name`;
  const hasPhotos = job ? (await db()`SELECT 1 FROM photos WHERE job_id=${job.id} LIMIT 1`).length > 0 : false;
  const v = (k: string) => job?.[k] ?? defaults[k] ?? "";
  return (
    <form action={saveJob} className="card grid gap-4 sm:grid-cols-2">
      {job && <input type="hidden" name="id" value={job.id} />}
      <div className="sm:col-span-2"><label className="label">{t("title")} *</label><input name="title" required defaultValue={v("title")} className="input" /></div>
      <div><label className="label">{t("riad")}</label>
        <select name="riad_id" defaultValue={String(v("riad_id"))} className="input">
          <option value="">—</option>{riads.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select></div>
      <div><label className="label">{t("trade")}</label>
        <select name="trade" defaultValue={v("trade") || "general"} className="input">
          {TRADES.map((x) => <option key={x} value={x}>{t("trade_" + x)}</option>)}
        </select></div>
      <div><label className="label">{t("status")}</label>
        <select name="status" defaultValue={v("status") || "pending"} className="input">
          {JOB_STATUSES.map((x) => <option key={x} value={x}>{t("status_" + x)}</option>)}
        </select></div>
      <div><label className="label">{t("priority")}</label>
        <select name="priority" defaultValue={v("priority") || "normal"} className="input">
          {PRIORITIES.map((x) => <option key={x} value={x}>{t("priority_" + x)}</option>)}
        </select></div>
      <div><label className="label">{t("scheduled_date")}</label><input type="date" name="scheduled_date" defaultValue={v("d")} className="input" /></div>
      <div><label className="label">{t("price")} (MAD)</label><input name="price" inputMode="decimal" defaultValue={job ? Number(job.price) : ""} className="input" /></div>
      <div className="sm:col-span-2"><label className="label">{t("assigned")}</label>
        <div className="flex flex-wrap gap-2">
          {members.length === 0 && <span className="text-sm text-ink/50">{t("no_members")}</span>}
          {members.map((m) => (
            <label key={m.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-sand-dark px-3 py-1.5 text-sm has-[:checked]:border-terra has-[:checked]:bg-terra/10">
              <input type="checkbox" name="member_ids" value={m.id} defaultChecked={job?.member_ids?.includes(m.id)} />
              {m.name} <span className="text-xs text-ink/50">({t("trade_" + m.trade)})</span>
            </label>
          ))}
        </div></div>
      <div className="sm:col-span-2"><label className="label">{t("description")}</label><textarea name="description" rows={4} defaultValue={v("description")} className="input" /></div>
      <div className="sm:col-span-2">
        <label className={`flex items-center gap-2 text-sm ${hasPhotos ? "" : "cursor-not-allowed text-ink/40"}`}>
          <input type="checkbox" name="is_public" disabled={!hasPhotos} defaultChecked={hasPhotos && job?.is_public} /> {t("show_public")}
        </label>
        {!hasPhotos && <p className="mt-1 ps-6 text-xs text-ink/50">{t("pub_need_photo")}</p>}
      </div>
      {defaults.next && <input type="hidden" name="next" value={defaults.next} />}
      <div className="sm:col-span-2"><button className="btn">{t("save")}</button></div>
    </form>
  );
}

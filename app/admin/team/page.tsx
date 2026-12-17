import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { TRADES } from "@/lib/dict";
import { todayISO } from "@/lib/dates";
import { deleteMember, saveMember } from "@/lib/actions";
import { ConfirmButton } from "@/components/ClientBits";

export default async function Team() {
  const { t, money } = await getT();
  const today = todayISO();
  const members = await db()`SELECT m.*, (SELECT COUNT(*)::int FROM attendance a WHERE a.member_id=m.id AND a.present
    AND date_trunc('month', a.day)=date_trunc('month', ${today}::date)) AS days FROM members m ORDER BY m.active DESC, m.name`;
  const tradeSelect = (def: string) => (
    <select name="trade" defaultValue={def} className="input">{TRADES.map((x) => <option key={x} value={x}>{t("trade_" + x)}</option>)}</select>
  );
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">{t("nav_team")}</h1>
      <form action={saveMember} className="card grid gap-3 sm:grid-cols-5 sm:items-end">
        <div><label className="label">{t("name")} *</label><input name="name" required className="input" /></div>
        <div><label className="label">{t("trade")}</label>{tradeSelect("general")}</div>
        <div><label className="label">{t("phone")}</label><input name="phone" type="tel" className="input" /></div>
        <div><label className="label">{t("daily_rate")}</label><input name="daily_rate" inputMode="decimal" className="input" /></div>
        <button className="btn">+ {t("new_member")}</button>
      </form>
      {members.length === 0 ? <p className="card text-ink/50">{t("no_members")}</p> : (
        <div className="space-y-3">
          {members.map((m) => (
            <div key={m.id} className={`card ${m.active ? "" : "opacity-60"}`}>
              <form action={saveMember} className="grid gap-3 sm:grid-cols-6 sm:items-end">
                <input type="hidden" name="id" value={m.id} />
                <div><label className="label">{t("name")}</label><input name="name" defaultValue={m.name} className="input" /></div>
                <div><label className="label">{t("trade")}</label>{tradeSelect(m.trade)}</div>
                <div><label className="label">{t("phone")}</label><input name="phone" defaultValue={m.phone ?? ""} className="input" /></div>
                <div><label className="label">{t("daily_rate")}</label><input name="daily_rate" defaultValue={Number(m.daily_rate)} className="input" /></div>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={m.active} /> {t("active")}</label>
                <button className="btn-ghost">{t("save")}</button>
              </form>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/60">
                <span>{t("days_present_month")}: <b>{m.days}</b> · ≈ {money(m.days * Number(m.daily_rate))}</span>
                <form action={deleteMember}><input type="hidden" name="id" value={m.id} /><ConfirmButton label={t("delete")} message={t("delete") + " ?"} /></form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

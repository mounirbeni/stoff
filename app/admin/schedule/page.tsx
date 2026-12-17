import { Hammer } from "lucide-react";
import Link from "next/link";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { addDays, isISODate, mondayOf, todayISO } from "@/lib/dates";
import { memberMap } from "@/lib/queries";
import { setAttendance } from "@/lib/actions";
import Badge from "@/components/Badge";

export default async function Schedule({ searchParams }: { searchParams: Promise<{ week?: string; day?: string }> }) {
  const { t, date } = await getT();
  const sp = await searchParams;
  const today = todayISO();
  const start = mondayOf(isISODate(sp.week) ? sp.week : today);
  const day = isISODate(sp.day) ? sp.day : today;
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const sql = db();
  const jobs = await sql`SELECT j.id, j.title, j.status, j.priority, j.member_ids, j.scheduled_date::text AS d, r.name AS riad
    FROM jobs j LEFT JOIN riads r ON r.id=j.riad_id
    WHERE j.scheduled_date BETWEEN ${start}::date AND ${days[6]}::date AND j.status <> 'cancelled' ORDER BY j.priority='high' DESC, j.id`;
  const members = await memberMap();
  const team = await sql`SELECT m.id, m.name, m.trade, a.present FROM members m
    LEFT JOIN attendance a ON a.member_id=m.id AND a.day=${day}::date WHERE m.active ORDER BY m.name`;
  const busy = new Set<number>(jobs.filter((j) => j.d === day).flatMap((j) => j.member_ids));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">{t("nav_schedule")}</h1>
        <div className="flex gap-2">
          <Link href={`/admin/schedule?week=${addDays(start, -7)}`} className="btn-ghost">{t("prev_week")}</Link>
          <Link href="/admin/schedule" className="btn-ghost">{t("today")}</Link>
          <Link href={`/admin/schedule?week=${addDays(start, 7)}`} className="btn-ghost">{t("next_week")}</Link>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-7">
        {days.map((d) => {
          const list = jobs.filter((j) => j.d === d);
          return (
            <div key={d} className={`card min-h-32 p-3 ${d === today ? "border-terra ring-2 ring-terra/20" : ""}`}>
              <div className="mb-2 flex items-center justify-between">
                <Link href={`/admin/schedule?week=${start}&day=${d}`} className={`text-xs font-bold uppercase ${d === day ? "text-terra" : "text-ink/60"}`}>
                  {date(d, { weekday: "short", day: "numeric", month: "short" })}
                </Link>
                <Link href={`/admin/jobs/new?date=${d}`} className="text-sm text-ink/40 hover:text-terra" title={t("new_job")}>+</Link>
              </div>
              <div className="space-y-2">
                {list.map((j) => (
                  <Link key={j.id} href={`/admin/jobs/${j.id}`} className={`block rounded-lg border-s-4 bg-sand p-2 text-xs hover:bg-sand-dark ${j.priority === "high" ? "border-red-500" : j.status === "done" ? "border-emerald-500" : "border-terra"}`}>
                    <div className="font-semibold">{j.title}</div>
                    <div className="text-ink/60">{j.riad ?? ""}</div>
                    <div className="text-ink/50">{j.member_ids.map((m: number) => members.get(m)).filter(Boolean).join(", ")}</div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <section className="card">
        <h2 className="mb-3 font-bold">{t("attendance")} — {date(day, { weekday: "long", day: "numeric", month: "long" })}</h2>
        {team.length === 0 ? <p className="text-sm text-ink/50">{t("no_members")}</p> : (
          <ul className="divide-y divide-sand">
            {team.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <div>
                  <span className="font-semibold">{m.name}</span> <span className="text-xs text-ink/50">{t("trade_" + m.trade)}</span>
                  {busy.has(m.id) && <Hammer className="ms-2 inline size-3.5 text-terra" />}
                </div>
                <form action={setAttendance} className="flex gap-1">
                  <input type="hidden" name="member_id" value={m.id} /><input type="hidden" name="day" value={day} />
                  <button name="present" value="1" className={`rounded-lg px-3 py-1 text-xs font-semibold ${m.present === true ? "bg-emerald-600 text-white" : "bg-sand hover:bg-sand-dark"}`}>{t("present")}</button>
                  <button name="present" value="0" className={`rounded-lg px-3 py-1 text-xs font-semibold ${m.present === false ? "bg-red-600 text-white" : "bg-sand hover:bg-sand-dark"}`}>{t("absent")}</button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

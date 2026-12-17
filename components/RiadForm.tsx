import { saveRiad } from "@/lib/actions";
import type { Row } from "@/lib/db";
import { getT } from "@/lib/i18n";

export default async function RiadForm({ riad }: { riad?: Row }) {
  const { t } = await getT();
  const f = (name: string, label: string, type = "text") => (
    <div><label className="label">{label}</label><input name={name} type={type} defaultValue={riad?.[name] ?? ""} className="input" /></div>
  );
  return (
    <form action={saveRiad} className="card grid gap-4 sm:grid-cols-2">
      {riad && <input type="hidden" name="id" value={riad.id} />}
      <div><label className="label">{t("name")} *</label><input name="name" required defaultValue={riad?.name ?? ""} className="input" /></div>
      {f("neighborhood", t("neighborhood"))}
      <div className="sm:col-span-2">{f("address", t("address"))}</div>
      {f("contact_name", t("contact"))}
      {f("phone", t("phone"), "tel")}
      {f("email", t("email"), "email")}
      <div className="sm:col-span-2"><label className="label">{t("notes")}</label><textarea name="notes" rows={3} defaultValue={riad?.notes ?? ""} className="input" /></div>
      <div className="sm:col-span-2"><button className="btn">{t("save")}</button></div>
    </form>
  );
}

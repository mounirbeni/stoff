import { getT } from "@/lib/i18n";
import { isISODate } from "@/lib/dates";
import JobForm from "@/components/JobForm";
import PageHeader from "@/components/PageHeader";

export default async function NewJob({ searchParams }: { searchParams: Promise<{ riad?: string; date?: string }> }) {
  const { t } = await getT();
  const sp = await searchParams;
  const defaults: Record<string, string> = {};
  if (sp.riad && /^\d+$/.test(sp.riad)) { defaults.riad_id = sp.riad; defaults.next = `/admin/riads/${sp.riad}`; }
  if (isISODate(sp.date)) { defaults.d = sp.date; defaults.next = "/admin/schedule"; }
  return (<div><PageHeader title={t("new_job")} /><JobForm defaults={defaults} /></div>);
}

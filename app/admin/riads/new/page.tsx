import { getT } from "@/lib/i18n";
import RiadForm from "@/components/RiadForm";
import PageHeader from "@/components/PageHeader";

export default async function NewRiad() {
  const { t } = await getT();
  return (<div><PageHeader title={t("new_riad")} /><RiadForm /></div>);
}

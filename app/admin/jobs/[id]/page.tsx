import Link from "next/link";
import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { deleteJob } from "@/lib/actions";
import JobForm from "@/components/JobForm";
import PageHeader from "@/components/PageHeader";
import { ConfirmButton } from "@/components/ClientBits";

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  const { t } = await getT();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [job] = await db()`SELECT *, scheduled_date::text AS d FROM jobs WHERE id=${id}`;
  if (!job) notFound();
  return (
    <div className="space-y-4">
      <PageHeader title={job.title} />
      <JobForm job={job} />
      <div className="flex flex-wrap gap-2">
        <Link href={`/admin/invoices/new?job=${job.id}`} className="btn-ghost">🧾 {t("new_invoice")}</Link>
        <form action={deleteJob}><input type="hidden" name="id" value={job.id} /><ConfirmButton label={t("delete")} message={t("delete") + " ?"} /></form>
      </div>
    </div>
  );
}

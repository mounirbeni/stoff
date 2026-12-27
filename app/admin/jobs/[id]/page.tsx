import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, ReceiptText } from "lucide-react";
import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { deleteJob } from "@/lib/actions";
import JobForm from "@/components/JobForm";
import PageHeader from "@/components/PageHeader";
import PhotoUploader from "@/components/PhotoUploader";
import PhotoGrid from "@/components/PhotoGrid";
import { ConfirmButton } from "@/components/ClientBits";

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  const { t } = await getT();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [job] = await db()`SELECT *, scheduled_date::text AS d FROM jobs WHERE id=${id}`;
  if (!job) notFound();
  const photos = await db()`SELECT id, kind FROM photos WHERE job_id=${id} ORDER BY id`;
  return (
    <div className="space-y-6">
      <PageHeader title={job.title} />
      <JobForm job={job} />
      <section className="card space-y-5">
        <div>
          <h2 className="font-bold">{t("photos")}</h2>
          <p className="text-sm text-ink/60">{t("photos_hint")}</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {(["before", "after"] as const).map((k) => (
            <div key={k} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/60">{t("photo_" + k)}</h3>
                <PhotoUploader kind={k} jobId={job.id} label={t("upload")} busyLabel={t("uploading")} />
              </div>
              <PhotoGrid photos={photos.filter((p) => p.kind === k)} empty={t("no_photos")} />
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/60">{t("photo_gallery")}</h3>
            <PhotoUploader kind="gallery" jobId={job.id} label={t("upload")} busyLabel={t("uploading")} />
          </div>
          <PhotoGrid photos={photos.filter((p) => p.kind === "gallery")} empty={t("no_photos")} />
        </div>
      </section>
      <div className="flex flex-wrap gap-2">
        <Link href={`/admin/quotes/new?job=${job.id}`} className="btn-ghost"><FileText className="size-4" />{t("new_quote")}</Link>
        <Link href={`/admin/invoices/new?job=${job.id}`} className="btn-ghost"><ReceiptText className="size-4" />{t("new_invoice")}</Link>
        <form action={deleteJob}><input type="hidden" name="id" value={job.id} /><ConfirmButton label={t("delete")} message={t("delete") + " ?"} /></form>
      </div>
    </div>
  );
}

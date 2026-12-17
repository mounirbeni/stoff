import { getT } from "@/lib/i18n";
import { db } from "@/lib/db";
import { TRADES } from "@/lib/dict";
import PhotoUploader from "@/components/PhotoUploader";
import PhotoGrid from "@/components/PhotoGrid";
import TradeIcon from "@/components/TradeIcon";

export default async function Settings() {
  const { t } = await getT();
  const photos = await db()`SELECT id, kind FROM photos WHERE job_id IS NULL`;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">{t("settings_title")}</h1>
        <p className="mt-1 text-sm text-ink/60">{t("site_photos_hint")}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {(["hero", "about"] as const).map((k) => (
          <section key={k} className="card space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-bold">{t(k === "hero" ? "hero_photo" : "about_photo")}</h2>
              <PhotoUploader kind={k} multiple={false} label={t("upload")} busyLabel={t("uploading")} />
            </div>
            <PhotoGrid tall photos={photos.filter((p) => p.kind === k)} empty={t("no_photos")} />
          </section>
        ))}
      </div>
      <section className="card space-y-4">
        <h2 className="font-bold">{t("trade_photos")}</h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {TRADES.map((tr) => (
            <div key={tr} className="space-y-3 rounded-2xl border border-sand-dark p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold"><TradeIcon trade={tr} className="size-4 text-terra" />{t("trade_" + tr)}</span>
                <PhotoUploader kind={`trade_${tr}`} multiple={false} label={t("upload")} busyLabel={t("uploading")} />
              </div>
              <PhotoGrid tall photos={photos.filter((p) => p.kind === `trade_${tr}`)} empty={t("no_photos")} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

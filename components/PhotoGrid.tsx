import { X } from "lucide-react";
import { deletePhoto } from "@/lib/actions";

export default function PhotoGrid({ photos, empty, tall }: { photos: Record<string, any>[]; empty: string; tall?: boolean }) {
  if (!photos.length)
    return <div className={`flex items-center justify-center rounded-xl border-2 border-dashed border-sand-dark text-sm text-ink/40 ${tall ? "h-48" : "h-28"}`}>{empty}</div>;
  return (
    <div className={`grid gap-3 ${tall ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3"}`}>
      {photos.map((p) => (
        <div key={p.id} className="group relative overflow-hidden rounded-xl bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/photo/${p.id}`} alt="" className={`w-full object-cover ${tall ? "h-56" : "h-32"}`} />
          <form action={deletePhoto} className="absolute end-2 top-2">
            <input type="hidden" name="id" value={p.id} />
            <button className="rounded-full bg-white/90 p-1.5 text-red-700 shadow hover:bg-white" aria-label="delete"><X className="size-4" /></button>
          </form>
        </div>
      ))}
    </div>
  );
}

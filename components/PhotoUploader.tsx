"use client";
import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2 } from "lucide-react";
import { uploadPhoto } from "@/lib/actions";

async function resize(file: File, max = 1800): Promise<Blob> {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob((b) => res(b!), "image/jpeg", 0.82));
}

export default function PhotoUploader({ kind, jobId, label, busyLabel, multiple = true }:
  { kind: string; jobId?: number; label: string; busyLabel: string; multiple?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [, start] = useTransition();
  const router = useRouter();
  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setBusy(true);
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", await resize(file), "photo.jpg");
      fd.append("kind", kind);
      if (jobId) fd.append("job_id", String(jobId));
      await uploadPhoto(fd);
    }
    setBusy(false);
    if (input.current) input.current.value = "";
    start(() => router.refresh());
  }
  return (
    <label className={`btn-ghost cursor-pointer ${busy ? "pointer-events-none opacity-60" : ""}`}>
      {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
      {busy ? busyLabel : label}
      <input ref={input} type="file" accept="image/*" multiple={multiple} className="hidden" onChange={onChange} />
    </label>
  );
}

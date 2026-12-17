"use client";
import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

export default function BeforeAfter({ before, after, beforeLabel, afterLabel }: { before: string; after: string; beforeLabel: string; afterLabel: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative h-full w-full select-none overflow-hidden" dir="ltr">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={afterLabel} className="absolute inset-0 h-full w-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={before} alt={beforeLabel} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute left-3 top-3 rounded bg-ink/70 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">{beforeLabel}</span>
      <span className="absolute right-3 top-3 rounded bg-terra px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg">
          <ChevronsLeftRight className="size-4" />
        </div>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${beforeLabel} / ${afterLabel}`} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}

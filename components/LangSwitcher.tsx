"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { setLocale } from "@/lib/actions";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/dict";

export default function LangSwitcher({ current, light }: { current: Locale; light?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); }, [current]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase transition ${
          light ? "border-white/20 text-white hover:bg-white/10" : "border-ink/10 text-ink/70 hover:bg-sand"}`}>
        <Globe className="size-4" />
        {current === "ar" ? "ع" : current}
        <ChevronDown className={`size-3.5 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <form action={setLocale} role="listbox"
          className="absolute end-0 z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-ink/10 bg-white p-1 text-ink shadow-xl">
          {LOCALES.map((l) => (
            <button key={l} name="lang" value={l} role="option" aria-selected={l === current}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                l === current ? "bg-sand font-semibold text-terra" : "hover:bg-sand"}`}>
              <span dir={l === "ar" ? "rtl" : "ltr"}>{LOCALE_NAMES[l]}</span>
              {l === current && <Check className="size-4" />}
            </button>
          ))}
        </form>
      )}
    </div>
  );
}

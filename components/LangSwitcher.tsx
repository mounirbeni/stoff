import { setLocale } from "@/lib/actions";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/dict";

export default function LangSwitcher({ current, light }: { current: Locale; light?: boolean }) {
  return (
    <form action={setLocale} className="flex gap-1">
      {LOCALES.map((l) => (
        <button key={l} name="lang" value={l} title={LOCALE_NAMES[l]}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition ${
            l === current ? (light ? "bg-white text-terra" : "bg-terra text-white") : light ? "text-white/80 hover:bg-white/10" : "text-ink/60 hover:bg-sand-dark"}`}>
          {l === "ar" ? "ع" : l}
        </button>
      ))}
    </form>
  );
}

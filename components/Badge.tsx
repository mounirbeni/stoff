const COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800", in_progress: "bg-blue-100 text-blue-800", done: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-stone-200 text-stone-600", draft: "bg-stone-200 text-stone-700", sent: "bg-blue-100 text-blue-800",
  paid: "bg-emerald-100 text-emerald-800", high: "bg-red-100 text-red-700", low: "bg-stone-100 text-stone-600",
  normal: "bg-sand text-ink/70", new: "bg-terra/15 text-terra-dark", handled: "bg-stone-100 text-stone-600",
};
export default function Badge({ kind, children }: { kind: string; children: React.ReactNode }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${COLORS[kind] ?? "bg-sand"}`}>{children}</span>;
}

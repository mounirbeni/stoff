export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const todayISO = () => {
  // Marrakech local date
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca" }).format(new Date());
};
export function addDays(s: string, n: number) {
  const d = new Date(s + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
}
export function mondayOf(s: string) {
  const d = new Date(s + "T00:00:00Z");
  const dow = (d.getUTCDay() + 6) % 7;
  return addDays(s, -dow);
}
export const isISODate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

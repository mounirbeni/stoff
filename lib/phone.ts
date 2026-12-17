/** Normalise a phone number to international digits (Morocco by default), e.g. "0645 63 88 33" -> "212645638833". */
export function intlPhone(raw?: string | null): string {
  let d = (raw ?? "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("2120")) d = "212" + d.slice(4);
  if (d.length === 10 && d.startsWith("0")) d = "212" + d.slice(1);
  if (d.length === 9 && /^[5-7]/.test(d)) d = "212" + d;
  return d;
}

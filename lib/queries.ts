import { db } from "./db";
// Invoice total expression reused across pages
export const invoiceTotalSQL = "(SELECT COALESCE(SUM((i->>'qty')::numeric * (i->>'price')::numeric),0) FROM jsonb_array_elements(items) i)";
export async function memberMap() {
  const rows = await db()`SELECT id, name FROM members ORDER BY name`;
  return new Map<number, string>(rows.map((r) => [r.id, r.name]));
}
// Quotes share the invoices table; their number starts with "DV-"
export const isQuoteNumber = (n: unknown) => String(n).startsWith("DV-");
export type BillingKind = "invoice" | "quote";
export const billingPath = (k: BillingKind) => (k === "quote" ? "/admin/quotes" : "/admin/invoices");
/** SQL condition keeping only invoices or only quotes; `col` is the number column, never user input. */
export const billingWhere = (k: BillingKind, col = "number") => `${col} ${k === "quote" ? "LIKE" : "NOT LIKE"} 'DV-%'`;

import { db } from "./db";
// Invoice total expression reused across pages
export const invoiceTotalSQL = "(SELECT COALESCE(SUM((i->>'qty')::numeric * (i->>'price')::numeric),0) FROM jsonb_array_elements(items) i)";
export async function memberMap() {
  const rows = await db()`SELECT id, name FROM members ORDER BY name`;
  return new Map<number, string>(rows.map((r) => [r.id, r.name]));
}

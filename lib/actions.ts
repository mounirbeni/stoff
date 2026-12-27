"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "./db";
import { checkPassword, endSession, requireAuth, startSession } from "./auth";
import { INVOICE_STATUSES, JOB_STATUSES, LOCALES, PRIORITIES, REQ_CATEGORIES, TRADES, URGENCIES } from "./dict";
import { isISODate, todayISO } from "./dates";
import { billingPath, isQuoteNumber } from "./queries";
import { isAdvert } from "./spam";

const str = (f: FormData, k: string, max = 2000) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
};
const num = (f: FormData, k: string) => {
  const n = Number(String(f.get(k) ?? "").replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};
const intOrNull = (f: FormData, k: string) => {
  const n = parseInt(String(f.get(k) ?? ""), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
};
const oneOf = <T extends readonly string[]>(v: string | null, list: T, def: T[number]): T[number] =>
  v && (list as readonly string[]).includes(v) ? (v as T[number]) : def;
const dateOrNull = (f: FormData, k: string) => {
  const v = str(f, k, 10);
  return isISODate(v) ? v : null;
};

/* ---------- locale & auth ---------- */
export async function setLocale(f: FormData) {
  const l = str(f, "lang", 5);
  if (l && (LOCALES as readonly string[]).includes(l))
    (await cookies()).set("lang", l, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/", "layout");
}
export async function login(_: unknown, f: FormData) {
  if (!checkPassword(String(f.get("password") ?? ""))) return { error: true };
  await startSession();
  redirect("/admin");
}
export async function logout() {
  await endSession();
  redirect("/login");
}

/* ---------- public quote request ---------- */
export async function submitRequest(_: unknown, f: FormData) {
  if (str(f, "website")) return { ok: true }; // honeypot
  const name = str(f, "name", 120), message = str(f, "message", 3000);
  if (!name || !message) return { ok: false };
  const phone = str(f, "phone", 40);
  if (!phone) return { ok: false };
  if (isAdvert({ texts: [name, message, str(f, "riad", 160), str(f, "address", 300), str(f, "neighborhood", 120)], email: str(f, "email", 160) }))
    return { ok: false, advert: true };
  const pick = (k: string, ok: readonly string[]) => { const v = str(f, k, 40); return v && ok.includes(v) ? v : null; };
  const category = pick("category", REQ_CATEGORIES), service = pick("service", [...TRADES, "other"]), urgency = pick("urgency", URGENCIES);
  const d = str(f, "preferred_date", 10), preferred = d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
  await db()`INSERT INTO requests (name, riad, phone, email, message, category, neighborhood, address, service, urgency, preferred_date)
    VALUES (${name}, ${str(f, "riad", 160)}, ${phone}, ${str(f, "email", 160)}, ${message}, ${category}, ${str(f, "neighborhood", 120)},
      ${str(f, "address", 300)}, ${service}, ${urgency}, ${preferred})`;
  revalidatePath("/admin");
  return { ok: true };
}

/* ---------- riads ---------- */
export async function saveRiad(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const v = {
    name: str(f, "name", 160) ?? "Riad", neighborhood: str(f, "neighborhood", 120), address: str(f, "address", 300),
    contact: str(f, "contact_name", 120), phone: str(f, "phone", 40), email: str(f, "email", 160), notes: str(f, "notes"),
  };
  let rid = id;
  if (id) {
    await db()`UPDATE riads SET name=${v.name}, neighborhood=${v.neighborhood}, address=${v.address}, contact_name=${v.contact},
      phone=${v.phone}, email=${v.email}, notes=${v.notes} WHERE id=${id}`;
  } else {
    const r = await db()`INSERT INTO riads (name, neighborhood, address, contact_name, phone, email, notes)
      VALUES (${v.name}, ${v.neighborhood}, ${v.address}, ${v.contact}, ${v.phone}, ${v.email}, ${v.notes}) RETURNING id`;
    rid = r[0].id;
  }
  revalidatePath("/admin", "layout");
  redirect(`/admin/riads/${rid}`);
}
export async function deleteRiad(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  if (id) await db()`DELETE FROM riads WHERE id=${id}`;
  revalidatePath("/admin", "layout");
  redirect("/admin/riads");
}

/* ---------- team ---------- */
export async function saveMember(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const name = str(f, "name", 120);
  if (!name) return;
  const trade = oneOf(str(f, "trade"), TRADES, "general");
  const phone = str(f, "phone", 40), rate = num(f, "daily_rate"), active = f.get("active") === "on";
  if (id) await db()`UPDATE members SET name=${name}, trade=${trade}, phone=${phone}, daily_rate=${rate}, active=${active} WHERE id=${id}`;
  else await db()`INSERT INTO members (name, trade, phone, daily_rate, active) VALUES (${name}, ${trade}, ${phone}, ${rate}, true)`;
  revalidatePath("/admin", "layout");
}
export async function deleteMember(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  if (id) {
    await db()`UPDATE jobs SET member_ids = array_remove(member_ids, ${id}::int)`;
    await db()`DELETE FROM members WHERE id=${id}`;
  }
  revalidatePath("/admin", "layout");
}

/* ---------- jobs ---------- */
export async function saveJob(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const title = str(f, "title", 200) ?? "—";
  const riad = intOrNull(f, "riad_id");
  const trade = oneOf(str(f, "trade"), TRADES, "general");
  const status = oneOf(str(f, "status"), JOB_STATUSES, "pending");
  const priority = oneOf(str(f, "priority"), PRIORITIES, "normal");
  const date = dateOrNull(f, "scheduled_date");
  const members = f.getAll("member_ids").map((x) => parseInt(String(x), 10)).filter((n) => n > 0);
  const price = num(f, "price"), desc = str(f, "description"), wantPub = f.get("is_public") === "on";
  // A job can only be public once it has at least one photo
  const pub = wantPub && !!id && (await db()`SELECT 1 FROM photos WHERE job_id=${id} LIMIT 1`).length > 0;
  if (id) {
    await db()`UPDATE jobs SET title=${title}, riad_id=${riad}, trade=${trade}, status=${status}, priority=${priority},
      scheduled_date=${date}, member_ids=${members}::int[], price=${price}, description=${desc}, is_public=${pub} WHERE id=${id}`;
  } else {
    await db()`INSERT INTO jobs (title, riad_id, trade, status, priority, scheduled_date, member_ids, price, description, is_public)
      VALUES (${title}, ${riad}, ${trade}, ${status}, ${priority}, ${date}, ${members}::int[], ${price}, ${desc}, ${pub})`;
  }
  revalidatePath("/", "layout");
  redirect(str(f, "next", 200)?.startsWith("/admin") ? str(f, "next", 200)! : "/admin/jobs");
}
export async function setJobStatus(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const status = oneOf(str(f, "status"), JOB_STATUSES, "pending");
  if (id) await db()`UPDATE jobs SET status=${status} WHERE id=${id}`;
  revalidatePath("/", "layout");
}
export async function deleteJob(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  if (id) await db()`DELETE FROM jobs WHERE id=${id}`;
  revalidatePath("/", "layout");
  redirect("/admin/jobs");
}

/* ---------- invoices ---------- */
function readItems(f: FormData) {
  const descs = f.getAll("item_desc").map(String), qtys = f.getAll("item_qty").map(String), prices = f.getAll("item_price").map(String);
  return descs
    .map((d, i) => ({ desc: d.trim().slice(0, 300), qty: Number(qtys[i]?.replace(",", ".")) || 0, price: Number(prices[i]?.replace(",", ".")) || 0 }))
    .filter((it) => it.desc && it.qty > 0);
}
export async function createInvoice(f: FormData) {
  await requireAuth();
  const items = readItems(f);
  const year = new Date().getFullYear();
  const c = await db()`SELECT COUNT(*)::int AS n FROM invoices WHERE number LIKE ${"F-" + year + "-%"}`;
  const number = `F-${year}-${String(c[0].n + 1).padStart(4, "0")}`;
  const r = await db()`INSERT INTO invoices (number, riad_id, job_id, issue_date, due_date, items, notes)
    VALUES (${number}, ${intOrNull(f, "riad_id")}, ${intOrNull(f, "job_id")}, ${dateOrNull(f, "issue_date") ?? todayISO()},
      ${dateOrNull(f, "due_date")}, ${JSON.stringify(items)}::jsonb, ${str(f, "notes")}) RETURNING id`;
  revalidatePath("/admin", "layout");
  redirect(`/admin/invoices/${r[0].id}`);
}
export async function createQuote(f: FormData) {
  await requireAuth();
  const day = dateOrNull(f, "issue_date") ?? todayISO();
  const base = `DV-${day.replaceAll("-", "")}`;
  const used = new Set((await db()`SELECT number FROM invoices WHERE number LIKE ${base + "%"}`).map((r) => r.number));
  let number = base;
  for (let i = 2; used.has(number); i++) number = `${base}-${i}`;
  const r = await db()`INSERT INTO invoices (number, riad_id, job_id, issue_date, due_date, items, notes)
    VALUES (${number}, ${intOrNull(f, "riad_id")}, ${intOrNull(f, "job_id")}, ${day},
      ${dateOrNull(f, "due_date")}, ${JSON.stringify(readItems(f))}::jsonb, ${str(f, "notes")}) RETURNING id`;
  revalidatePath("/admin", "layout");
  redirect(`/admin/quotes/${r[0].id}`);
}
export async function updateInvoiceStatus(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const status = oneOf(str(f, "status"), INVOICE_STATUSES, "draft");
  if (!id) return;
  if (status === "paid") {
    await db()`UPDATE invoices SET status='paid',
      paid_amount=(SELECT COALESCE(SUM((i->>'qty')::numeric * (i->>'price')::numeric),0) FROM jsonb_array_elements(items) i) WHERE id=${id} AND number NOT LIKE 'DV-%'`;
  } else await db()`UPDATE invoices SET status=${status} WHERE id=${id}`;
  revalidatePath("/admin", "layout");
}
export async function recordPayment(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  if (id) await db()`UPDATE invoices SET paid_amount=${num(f, "paid_amount")} WHERE id=${id}`;
  revalidatePath("/admin", "layout");
}
export async function deleteInvoice(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const gone = id ? await db()`DELETE FROM invoices WHERE id=${id} RETURNING number` : [];
  revalidatePath("/admin", "layout");
  redirect(billingPath(gone[0] && isQuoteNumber(gone[0].number) ? "quote" : "invoice"));
}

/* ---------- attendance & requests ---------- */
export async function setAttendance(f: FormData) {
  await requireAuth();
  const member = intOrNull(f, "member_id"), day = dateOrNull(f, "day");
  const present = f.get("present") === "1";
  if (member && day)
    await db()`INSERT INTO attendance (member_id, day, present) VALUES (${member}, ${day}, ${present})
      ON CONFLICT (member_id, day) DO UPDATE SET present = EXCLUDED.present`;
  revalidatePath("/admin", "layout");
}
export async function markRequest(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  const status = str(f, "status") === "new" ? "new" : "handled";
  if (id) await db()`UPDATE requests SET status=${status} WHERE id=${id}`;
  revalidatePath("/admin", "layout");
}
export async function requestToRiad(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  if (!id) return;
  const q = await db()`SELECT * FROM requests WHERE id=${id}`;
  if (!q[0]) return;
  const r = await db()`INSERT INTO riads (name, contact_name, phone, email, notes)
    VALUES (${q[0].riad || q[0].name}, ${q[0].name}, ${q[0].phone}, ${q[0].email}, ${q[0].message}) RETURNING id`;
  await db()`UPDATE requests SET status='handled' WHERE id=${id}`;
  revalidatePath("/admin", "layout");
  redirect(`/admin/riads/${r[0].id}`);
}

/* ---------- photos ---------- */
const PHOTO_KINDS = ["before", "after", "gallery", "hero", "about", ...TRADES.map((x) => `trade_${x}` as const)] as const;
export async function uploadPhoto(f: FormData) {
  await requireAuth();
  const file = f.get("file");
  if (!(file instanceof Blob) || file.size === 0 || file.size > 3_500_000) return { ok: false };
  const mime = ["image/jpeg", "image/png", "image/webp"].includes(file.type) ? file.type : "image/jpeg";
  const kind = oneOf(str(f, "kind"), PHOTO_KINDS, "gallery");
  const job = intOrNull(f, "job_id");
  const b64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  if (!job && !["before", "after", "gallery"].includes(kind)) await db()`DELETE FROM photos WHERE kind=${kind} AND job_id IS NULL`;
  await db()`INSERT INTO photos (job_id, kind, mime, data) VALUES (${job}, ${kind}, ${mime}, decode(${b64}, 'base64'))`;
  revalidatePath("/", "layout");
  return { ok: true };
}
export async function deletePhoto(f: FormData) {
  await requireAuth();
  const id = intOrNull(f, "id");
  if (id) await db()`DELETE FROM photos WHERE id=${id}`;
  revalidatePath("/", "layout");
}

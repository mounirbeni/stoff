import { db } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  const [p] = await db()`SELECT mime, encode(data, 'base64') AS b64 FROM photos WHERE id=${id}`;
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(p.b64, "base64"), {
    headers: { "Content-Type": p.mime, "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable" },
  });
}

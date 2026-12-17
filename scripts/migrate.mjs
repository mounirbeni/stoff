import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";
const url = process.env.DATABASE_URL;
if (!url) { console.error("DATABASE_URL is missing"); process.exit(1); }
const sql = neon(url);
const ddl = readFileSync(new URL("../lib/schema.sql", import.meta.url), "utf8");
for (const stmt of ddl.split(";").map((s) => s.trim()).filter(Boolean)) await sql.query(stmt);
console.log("Database schema ready.");

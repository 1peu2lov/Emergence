import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing");
  process.exit(1);
}

const sql = neon(url);
const raw = readFileSync(new URL("../db/001_inventory.sql", import.meta.url), "utf8");
const statements = raw
  .split(";")
  .map((part) => part.trim())
  .filter(Boolean);

for (const statement of statements) {
  await sql.query(statement);
}

console.log(`OK: ran ${statements.length} statements`);

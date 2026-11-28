import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing");
  process.exit(1);
}

const sql = neon(url);
const dirPath = fileURLToPath(new URL("../db/", import.meta.url));
const files = readdirSync(dirPath)
  .filter((name) => name.endsWith(".sql"))
  .sort();

for (const file of files) {
  const raw = readFileSync(join(dirPath, file), "utf8");
  const statements = raw
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await sql.query(statement);
  }
  console.log(`OK: ${file} (${statements.length} statements)`);
}

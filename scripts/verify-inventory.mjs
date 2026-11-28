import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const rows = await sql`
  SELECT product_id, size, quantity
  FROM inventory
  ORDER BY product_id, size
`;

console.log(`rows ${rows.length}`);
for (const row of rows) {
  console.log(`${row.product_id}:${row.size}=${row.quantity}`);
}

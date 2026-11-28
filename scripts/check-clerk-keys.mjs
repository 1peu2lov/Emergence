import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const i = line.indexOf("=");
      return [line.slice(0, i), line.slice(i + 1)];
    }),
);

function inspect(name) {
  const v = env[name] ?? "";
  const trimmed = v.trim().replace(/^["']|["']$/g, "");
  console.log(`${name}:`);
  console.log(`  present=${Boolean(v)}`);
  console.log(`  length=${v.length}`);
  console.log(`  hasSurroundingQuotes=${/^["']/.test(v.trim())}`);
  console.log(`  hasWhitespace=${/\s/.test(v)}`);
  console.log(`  prefix=${trimmed.slice(0, 8) || "(empty)"}`);
  console.log(`  validPk=${/^pk_(test|live)_[A-Za-z0-9]+/.test(trimmed)}`);
  console.log(`  validSk=${/^sk_(test|live)_[A-Za-z0-9]+/.test(trimmed)}`);
  return trimmed;
}

const pk = inspect("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY");
const sk = inspect("CLERK_SECRET_KEY");
const pkMode = (pk.match(/^pk_(test|live)_/) || [])[1];
const skMode = (sk.match(/^sk_(test|live)_/) || [])[1];
console.log(
  `modes: pk=${pkMode || "unknown"} sk=${skMode || "unknown"} match=${Boolean(
    pkMode && skMode && pkMode === skMode,
  )}`,
);

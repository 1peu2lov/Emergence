import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const path = ".env.local";
let text = readFileSync(path, "utf8");
const keys = ["NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "CLERK_SECRET_KEY"];

for (const key of keys) {
  text = text.replace(new RegExp(`^${key}=.*$`, "m"), (line) => {
    const i = line.indexOf("=");
    let value = line.slice(i + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    return `${key}=${value}`;
  });
}

writeFileSync(path, text);
console.log("quotes stripped in .env.local");

const env = Object.fromEntries(
  text
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const i = line.indexOf("=");
      return [line.slice(0, i), line.slice(i + 1)];
    }),
);

for (const key of keys) {
  const value = env[key];
  if (!value) {
    console.error(`MISSING ${key}`);
    process.exit(1);
  }
  for (const environment of ["development", "preview", "production"]) {
    const result = spawnSync(
      "npx",
      ["vercel", "env", "add", key, environment, "--force", "--yes"],
      {
        input: `${value}\n`,
        encoding: "utf8",
        shell: true,
      },
    );
    const ok =
      (result.stdout || "").includes("Overrode") ||
      (result.stdout || "").includes("Added") ||
      result.status === 0;
    console.log(`${key} @ ${environment}: ${ok ? "OK" : "FAIL"}`);
  }
}

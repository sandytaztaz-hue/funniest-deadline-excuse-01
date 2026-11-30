import { readFileSync } from "node:fs";

const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();
const line = text.split(/\r?\n/).find((l) => l.trim().length > 0)?.trim() ?? "";
if (line.length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}
console.log(line);

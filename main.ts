import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "// Renaming this variable broke prod once, so the typo is now an API.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

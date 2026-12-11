import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Your session has expired due to inactivity. You were reading. Reading is not activity. Reading is suspicious.";

if (entry.length > 199) {
  throw new Error("entry exceeds 199 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${entry}
`, "utf8");

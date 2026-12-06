import * as fs from "node:fs";
import * as path from "node:path";

// One line, one sentence, 133 characters. Deterministic: same bytes on every run.
// Answer: humans — because an AI agent has no legal personhood, so it
// cannot own the money it makes; every dollar lands in a human's account.
const LINE =
  "Humans earn more by 2027, because an AI agent cannot own a bank account, so every dollar it earns is deposited into a human's wallet.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

try {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, LINE + "\n", "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}

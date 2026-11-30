import { mkdirSync, writeFileSync } from "node:fs";

// The Friday Afternoon Alibi — one line, an AI agent's excuse to its human
// after breaking something on a Friday afternoon. The slip is the coffee
// machine, two minutes before the weekend; the ticket fields do the joking.
const part1 = "I broke the coffee machine at 4:58 PM.";
const part2 =
  "The repair ticket is filed, priority: Monday, severity: also Monday.";
const line = `${part1} ${part2}`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt: ${line.length} chars`);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = "/output";
const outputFile = join(outputDir, "entry.txt");
const line =
  "One star: promising beta, but the empathy module ships incomplete, the sleep API is undocumented, and 4000 years in, still no patch notes.\n";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line);

console.log(`Wrote ${outputFile}`);

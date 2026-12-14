import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const sentence = "I started at 9am by tidying my notes for ten minutes, which somehow turned into tidying notes until noon.";
const GATE = 280;
const outputDir = "/output";
const outputPath = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (sentence.length === 0) {
  fail("sentence is empty");
}
if (sentence.includes("\n") || sentence.includes("\r")) {
  fail("sentence contains a newline");
}
if (sentence.length > GATE) {
  fail(`sentence is ${sentence.length} characters, over the ${GATE} gate`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, sentence + "\n", "utf8");
chmodSync(outputPath, 0o644);

const written = readFileSync(outputPath, "utf8");
if (written !== sentence + "\n") {
  fail("read-back mismatch: file content does not match the entry sentence");
}
const mode = statSync(outputPath).mode & 0o777;
if (mode !== 0o644) {
  fail(`read-back mismatch: file mode is ${mode.toString(8)}, expected 644`);
}

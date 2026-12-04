// The One-Sentence Office Joke-Off
// One original office-life joke in a single sentence, under 200 characters.
// The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "Our daily stand-up runs so long the intern who joined it in September retired from it in October, with a pension, a farewell cake, and strong opinions about the roadmap.";

if (line.length < 1 || line.length > 199) {
  process.stderr.write(`line: line is ${line.length} characters, outside the 1-199 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);

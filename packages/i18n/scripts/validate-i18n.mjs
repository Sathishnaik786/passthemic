import fs from 'node:fs';
import path from 'node:path';

const dictPath = path.resolve(import.meta.dirname, '../src/dictionaries.ts');
const src = fs.readFileSync(dictPath, 'utf8');

const locales = ['en-IN', 'hi-IN', 'te-IN', 'ar'];
const counts = {};

for (const loc of locales) {
  const escaped = loc.replace('-', '\\-');
  const match = src.match(new RegExp(`['"]?${escaped}['"]?:\\s*\\{[\\s\\S]*?\\n\\s{2}\\},`));
  if (!match) {
    console.error(`Missing locale block: ${loc}`);
    process.exit(1);
  }
  const keys = [...match[0].matchAll(/^\s{6}([a-zA-Z0-9_]+):/gm)].map((m) => m[1]);
  counts[loc] = keys.length;
}

console.log('Dictionary key counts per locale:', counts);
const uniqueCounts = new Set(Object.values(counts));
if (uniqueCounts.size !== 1) {
  console.error('Key count mismatch across locales!');
  process.exit(1);
}
console.log('All locales have identical key parity.');

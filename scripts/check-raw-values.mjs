// Fails when component code uses raw values instead of tokens:
// hex colors, rgb()/hsl(), px/rem units, or Tailwind arbitrary values like w-[13px].
import fs from 'node:fs';
import path from 'node:path';
const dir = new URL('../src/components/', import.meta.url).pathname;
const rules = [
  [/#[0-9a-fA-F]{3,8}\b/, 'hex color'],
  [/\b(rgba?|hsla?|oklch)\(/, 'raw color function'],
  [/\b\d+(\.\d+)?(px|rem|em)\b/, 'raw unit'],
  [/[a-z]-\[[^\]]+\]/, 'Tailwind arbitrary value'],
];
const files = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|css)$/.test(p)) files.push(p);
  }
};
if (fs.existsSync(dir)) walk(dir);
const problems = [];
for (const f of files) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (line.includes('raw-value-ok')) return;
    for (const [re, label] of rules) if (re.test(line)) problems.push(`${path.relative(process.cwd(), f)}:${i + 1} ${label}: ${line.trim()}`);
  });
}
if (problems.length) { console.error(`Raw values found (use tokens):\n${problems.join('\n')}`); process.exit(1); }
console.log(`check-raw-values: ${files.length} files clean`);

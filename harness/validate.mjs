import { readFile } from 'node:fs/promises';

const VERDICTS = new Set(['PASS', 'FAIL', 'INCONCLUSIVE', 'NOT PROVEN']);
const FW = /^(auto|\d{2}\.\d{2})$/;
const COLS = 8;

const text = await readFile(new URL('./ledger.md', import.meta.url), 'utf8');
const rows = text.split('\n').filter(l => l.trim().startsWith('|'));
const body = rows.slice(2);
const errors = [];

body.forEach((row, i) => {
  const cells = row.split('|').slice(1, -1).map(c => c.trim());
  const n = i + 1;
  if (cells.length !== COLS) return errors.push(`row ${n}: ${cells.length} cols, want ${COLS}`);
  if (!/^\d{14}$/.test(cells[0])) errors.push(`row ${n}: boot not 14 digits`);
  if (!FW.test(cells[1])) errors.push(`row ${n}: fw "${cells[1]}"`);
  if (!VERDICTS.has(cells[4].toUpperCase())) errors.push(`row ${n}: verdict "${cells[4]}"`);
  if (!cells[5].startsWith('results/')) errors.push(`row ${n}: capture not under results/`);
});

if (!body.length) errors.push('ledger empty');

if (errors.length) {
  console.error('ledger invalid:\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log('ledger ok — ' + body.length + ' row(s)');

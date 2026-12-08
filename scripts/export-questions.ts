import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { SEED_QUESTIONS } from '../src/data/seed';

const root = path.resolve(import.meta.dir, '..');
const outDir = path.join(root, 'exports');
const imagesDir = path.join(outDir, 'images');

const COLUMNS = [
  'id',
  'source',
  'epreuve',
  'theme',
  'type',
  'bareme',
  'statement',
  'expectedAnswer',
  'explanation',
  'example',
  'image',
] as const;

function csvCell(value: unknown): string {
  const text = value === undefined || value === null ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

await mkdir(imagesDir, { recursive: true });

const rows = SEED_QUESTIONS.map((question) => ({
  id: question.id,
  source: question.source ?? 'fiches',
  epreuve: question.epreuve,
  theme: question.theme,
  type: question.type,
  bareme: question.bareme,
  statement: question.statement,
  expectedAnswer: question.expectedAnswer,
  explanation: question.explanation,
  example: question.example ?? '',
  image: question.image ?? '',
}));

await writeFile(
  path.join(outDir, 'questions.json'),
  `${JSON.stringify(rows, null, 2)}\n`,
  'utf8',
);

const csv = [
  COLUMNS.join(','),
  ...rows.map((row) => COLUMNS.map((column) => csvCell(row[column])).join(',')),
].join('\n');
await writeFile(path.join(outDir, 'questions.csv'), `${csv}\n`, 'utf8');

const copied: string[] = [];
const missing: string[] = [];
for (const row of rows) {
  if (!row.image) continue;
  const source = path.join(root, 'public', row.image.replace(/^\//, ''));
  if (!existsSync(source)) {
    missing.push(row.image);
    continue;
  }
  const target = path.join(imagesDir, path.basename(row.image));
  await copyFile(source, target);
  copied.push(path.basename(row.image));
}

const bySource = rows.reduce<Record<string, number>>((acc, row) => {
  acc[row.source] = (acc[row.source] ?? 0) + 1;
  return acc;
}, {});

console.log(`Export : ${rows.length} fiches → exports/questions.json et exports/questions.csv`);
console.log('Par source :', bySource);
console.log(`Images copiées (${copied.length}) :`, copied.join(', ') || 'aucune');
if (missing.length > 0) console.log('Images introuvables :', missing.join(', '));

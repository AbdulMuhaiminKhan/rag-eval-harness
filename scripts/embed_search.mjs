// Embeds the pieces in docs/search/pages.json and writes docs/search/vectors.bin (384 signed bytes per piece).
// Uses the same quantized model as the page, so stored vectors and typed questions match.
//   npm install --no-save @huggingface/transformers@4.3.2 && node scripts/embed_search.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { pipeline } from '@huggingface/transformers';

const folder = new URL('../docs/search/', import.meta.url);
const pages = JSON.parse(await readFile(new URL('pages.json', folder), 'utf8'));
const pieces = pages.flatMap((p) => p.cuts.map(([from, to]) => p.text.slice(from, to)));
const embed = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', { dtype: 'q8' });

const bytes = new Int8Array(pieces.length * 384);
// Similar lengths together, so short pieces aren't padded to the longest one.
const order = pieces.map((_, i) => i).sort((a, b) => pieces[a].length - pieces[b].length);
const BATCH = 16;
for (let i = 0; i < order.length; i += BATCH) {
  const batch = order.slice(i, i + BATCH);
  const { data } = await embed(batch.map((n) => pieces[n]), { pooling: 'mean', normalize: true });
  batch.forEach((n, row) => {
    for (let d = 0; d < 384; d++) bytes[n * 384 + d] = Math.round(127 * data[row * 384 + d]);
  });
  if (i % 800 === 0) console.log(`${i} of ${order.length}`);
}
await writeFile(new URL('vectors.bin', folder), bytes);
console.log(`${pieces.length} vectors`);

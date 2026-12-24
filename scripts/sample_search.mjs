// Saves what the page needs to answer its sample questions without downloading a model: docs/search/samples.json.
//   node scripts/sample_search.mjs    (after embed_search.mjs)
import { readFile, writeFile } from 'node:fs/promises';
import { AutoModelForSequenceClassification, AutoTokenizer, pipeline } from '@huggingface/transformers';
import { cutPages, fuse, keywordIndex, meaningIndex } from '../docs/search.js';

const SAMPLES = ['c0078', 'c0012', 'c0014', 'c0106']; // held-out questions on which the setups disagree
const RERANKER = 'Xenova/ms-marco-MiniLM-L-6-v2';
const read = (path) => readFile(new URL(`../${path}`, import.meta.url));

const pieces = cutPages(JSON.parse(await read('docs/search/pages.json')));
const keywords = keywordIndex(pieces);
const meaning = meaningIndex(new Int8Array(new Uint8Array(await read('docs/search/vectors.bin')).buffer));
const embed = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', { dtype: 'q8' });
const tokenizer = await AutoTokenizer.from_pretrained(RERANKER);
const reranker = await AutoModelForSequenceClassification.from_pretrained(RERANKER, { dtype: 'q8' });
const heldout = String(await read('data/eval/heldout.jsonl')).trim().split('\n').map((line) => JSON.parse(line));

const samples = [];
for (const qid of SAMPLES) {
  const { question, evidence: [{ doc_id: page, quote }] } = heldout.find((q) => q.qid === qid);
  const { data } = await embed([question], { pooling: 'mean', normalize: true });
  const vector = Array.from(data, (x) => Math.round(x * 1e4));
  const lists = [meaning(vector, 50), keywords(question, 50)];
  const read20 = [...new Set([...lists, fuse(lists, 50)].flatMap((list) => list.slice(0, 20)))];
  const texts = read20.map((i) => pieces[i].text);
  const { logits } = await reranker(tokenizer(texts.map(() => question), { text_pair: texts, padding: true, truncation: true }));
  samples.push({ question, page, quote, vector, scores: read20.map((i, n) => [i, Number(logits.data[n].toFixed(3))]) });
}
await writeFile(new URL('../docs/search/samples.json', import.meta.url), JSON.stringify(samples));

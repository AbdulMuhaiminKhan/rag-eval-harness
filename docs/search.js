// The same search as src/rageval/retrieval.py: BM25 keywords, embeddings, and reciprocal rank fusion of the two.
const STOP = new Set(('a an and are as at be by can do does for from how i if in is it of on or that the this '
  + 'to was what when where which who why will with you your').split(' '));
export const tokenize = (text) => (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((t) => !STOP.has(t));

export const cutPages = (pages) => pages.flatMap((page) => page.cuts.map(([from, to]) => ({ page, text: page.text.slice(from, to) })));

// rank_bm25's BM25Okapi with its defaults, including the floor for words found in more than half of the pieces.
export function keywordIndex(pieces, { k1 = 1.5, b = 0.75, epsilon = 0.25 } = {}) {
  const postings = new Map();
  const lengths = pieces.map(({ text }, i) => {
    const words = tokenize(text);
    for (const w of words) {
      let list = postings.get(w);
      if (!list) postings.set(w, list = []);
      if (list.at(-1)?.[0] === i) list.at(-1)[1]++;
      else list.push([i, 1]);
    }
    return words.length;
  });
  const mean = lengths.reduce((a, x) => a + x, 0) / lengths.length;
  const idf = new Map();
  let sum = 0;
  for (const [w, { length: n }] of postings) {
    const value = Math.log(pieces.length - n + 0.5) - Math.log(n + 0.5);
    idf.set(w, value);
    sum += value;
  }
  const floor = epsilon * sum / idf.size;
  return (question, count) => {
    const scores = new Float64Array(pieces.length);
    for (const w of tokenize(question)) {
      for (const [i, f] of postings.get(w) ?? []) {
        const weight = idf.get(w) < 0 ? floor : idf.get(w);
        scores[i] += weight * f * (k1 + 1) / (f + k1 * (1 - b + b * lengths[i] / mean));
      }
    }
    return best(scores, count).filter((i) => scores[i] > 0);
  };
}

export function meaningIndex(bytes, size = 384) {
  return (vector, count) => {
    const scores = new Float64Array(bytes.length / size);
    for (let i = 0; i < scores.length; i++) {
      let dot = 0;
      for (let d = 0; d < size; d++) dot += bytes[i * size + d] * vector[d];
      scores[i] = dot;
    }
    return best(scores, count);
  };
}

const best = (scores, count) => [...scores.keys()].sort((a, b) => scores[b] - scores[a] || a - b).slice(0, count);

export function fuse(rankings, count, k = 60) {
  const scores = new Map();
  for (const ranking of rankings) ranking.forEach((i, r) => scores.set(i, (scores.get(i) ?? 0) + 1 / (k + r + 1)));
  return [...scores.keys()].sort((a, b) => scores.get(b) - scores.get(a)).slice(0, count);
}

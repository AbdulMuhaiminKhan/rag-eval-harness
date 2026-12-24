import { tokenize, cutPages, keywordIndex, meaningIndex, fuse } from './search.js';

const $ = (id) => document.getElementById(id);
const el = (tag, className, ...children) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
};
const DEPTH = 50; // how many each search hands on, as in configs/best.yaml
const REORDER = 20; // the second model reads 20 here instead of 50, to stay quick without a graphics card
const nth = (n) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th'}`;
const say = (...parts) => $('status').replaceChildren(...parts);
const ask = $('ask');

const get = async (path) => {
  const response = await fetch(`search/${path}`);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response;
};
const samples = await (await get('samples.json')).json();
const files = Promise.all([get('pages.json').then((r) => r.json()), get('vectors.bin').then((r) => r.arrayBuffer())])
  .then(([pages, bytes]) => {
    const pieces = cutPages(pages);
    return { pieces, keywords: keywordIndex(pieces), meaning: meaningIndex(new Int8Array(bytes)) };
  });

/* the two models, only fetched for a question of your own */
let worker;
const waiting = new Map();
let calls = 0;
function run(message) {
  if (!worker) {
    worker = new Worker('models.js', { type: 'module' });
    const fail = (error) => {
      waiting.forEach(({ reject }) => reject(error));
      waiting.clear();
      worker = undefined;
    };
    worker.onerror = () => fail(new Error('The model could not be loaded'));
    worker.onmessage = ({ data }) => {
      if (data.progress !== undefined) {
        say(`Downloading the ${data.which === 'embed' ? 'search' : 're-ordering'} model, 23 MB, once: ${data.progress}%`);
        return;
      }
      const { resolve, reject } = waiting.get(data.id);
      waiting.delete(data.id);
      if (data.error) reject(new Error(data.error)); else resolve(data.result);
    };
  }
  const id = ++calls;
  return new Promise((resolve, reject) => {
    waiting.set(id, { resolve, reject });
    worker.postMessage({ id, ...message });
  });
}
const vectors = new Map(samples.map((s) => [s.question, s.vector.map((x) => x / 1e4)]));
const readings = new Map(samples.map((s) => [s.question, new Map(s.scores)]));

const plain = (text) => text.replace(/\s+/g, ' ');
const isAnswer = (sample, { page, text }) => sample?.page === page.id && plain(text).includes(plain(sample.quote));

/* Markdown marks go, code stays as it is. */
const tidy = (text) => text.replace(/^\s*(```|~~~).*$/gm, '').replace(/^#{1,6}\s+(.*?)(\s*\{#.*\})?$/gm, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\{#[^}]*\}/g, '').replace(/\n{3,}/g, '\n\n').trim();

function mark(text, words) {
  const parts = text.split(/([A-Za-z0-9]+)/);
  return parts.map((part, i) => (i % 2 && words.has(part.toLowerCase()) ? el('mark', '', part) : part));
}

/* The stretch of about 330 characters with the most words from the question, or the known answer. */
function excerpt(text, words, quote) {
  const size = 330;
  if (text.length <= size + 60) return [0, text.length];
  let start = 0;
  const known = quote ? text.indexOf(tidy(quote).slice(0, 40)) : -1;
  if (known >= 0) start = Math.max(0, known - 60);
  else {
    let most = -1;
    for (let from = 0; from < text.length - size / 2; from += 40) {
      const n = new Set(tokenize(text.slice(from, from + size)).filter((w) => words.has(w))).size;
      if (n > most) [most, start] = [n, from];
    }
  }
  if (start) start = text.indexOf(' ', start) + 1;
  const end = Math.min(text.length, start + size);
  return [start, end === text.length ? end : text.lastIndexOf(' ', end)];
}

function card(piece, question, sample, note) {
  const words = new Set(tokenize(question));
  const right = isAnswer(sample, piece);
  const text = tidy(piece.text);
  const [from, to] = excerpt(text, words, right && sample.quote);
  const link = el('a', '', piece.page.title);
  link.href = `https://kubernetes.io/docs/${piece.page.id === 'home' ? '' : `${piece.page.id}/`}`;
  const quote = right ? tidy(sample.quote) : '';
  const show = (part) => {
    const at = quote ? part.indexOf(quote) : -1;
    return at < 0 ? mark(part, words) : [...mark(part.slice(0, at), words), el('strong', '', ...mark(quote, words)), ...mark(part.slice(at + quote.length), words)];
  };
  const body = el('p', 'text', from ? '… ' : '', ...show(text.slice(from, to).replace(/\n{2,}/g, '\n')), to < text.length ? ' …' : '');
  const item = el('li', right ? 'right' : '', el('h3', '', link), el('p', 'note', right ? el('b', '', 'The answer is here. ') : '', note), body);
  if (from || to < text.length) {
    const more = el('button', 'more', 'Show the whole passage');
    more.type = 'button';
    more.addEventListener('click', () => { body.replaceChildren(...show(text)); more.remove(); });
    item.append(more);
  }
  return item;
}

let latest = 0;
async function search() {
  const turn = ++latest;
  const question = $('question').value.trim();
  const { by, order } = Object.fromEntries(new FormData(ask));
  const sample = samples.find((s) => s.question === question);
  [...$('samples').children].forEach((li, i) => li.firstChild.setAttribute('aria-pressed', String(samples[i] === sample)));
  if (!question) {
    $('hits').replaceChildren();
    say('Type a question, or pick one of mine.');
    return;
  }
  $('hits').classList.add('old');
  try {
    const { pieces, keywords, meaning } = await files;
    if (turn !== latest) return;
    const lists = {};
    if (by !== 'meaning') lists.keywords = keywords(question, DEPTH);
    if (by !== 'keywords') {
      if (!vectors.has(question)) {
        say('Reading your question…');
        vectors.set(question, await run({ which: 'embed', question }));
      }
      lists.meaning = meaning(vectors.get(question), DEPTH);
    }
    let found = by === 'both' ? fuse([lists.meaning, lists.keywords], DEPTH) : lists[by];
    const before = found;
    if (order === 'rerank' && found.length) {
      found = found.slice(0, REORDER);
      const known = readings.get(question) ?? new Map();
      readings.set(question, known);
      const unread = found.filter((i) => !known.has(i));
      if (unread.length) {
        say(`The second model is reading the best ${found.length} passages…`);
        const scores = await run({ which: 'rerank', question, texts: unread.map((i) => pieces[i].text) });
        unread.forEach((i, n) => known.set(i, scores[n]));
      }
      found = [...found].sort((a, b) => known.get(b) - known.get(a));
    }
    if (turn !== latest) return;

    const place = (list, i) => (list.includes(i) ? nth(list.indexOf(i) + 1) : 'nowhere');
    const note = (i) => {
      const was = order === 'rerank' ? `It was ${nth(before.indexOf(i) + 1)} before the re-ordering.` : '';
      if (by !== 'both') return was;
      return `${was ? `${was} ` : ''}Keywords put it ${place(lists.keywords, i)}, meaning ${place(lists.meaning, i)}.`;
    };
    const top = found.slice(0, 5);
    $('hits').replaceChildren(...top.map((i) => card(pieces[i], question, sample, note(i))));
    if (!top.length) say('No passage shares a word with that question. Try searching by meaning.');
    else if (sample) {
      const at = found.findIndex((i) => isAnswer(sample, pieces[i]));
      if (at >= 0 && at < 5) say(el('b', '', at ? `Found it, in ${nth(at + 1)} place.` : 'Found it, right at the top.'), ` Here are the best five of ${pieces.length.toLocaleString('en')} passages.`);
      else say(el('b', 'miss', 'Missed it.'), at < 0 ? ' The passage with the answer isn’t among the best five, or anywhere near.' : ` The passage with the answer came ${nth(at + 1)}, below the five you see here.`, ' Try another way to search.');
    } else say(`The best ${top.length} of ${pieces.length.toLocaleString('en')} passages.`);
  } catch (error) {
    console.warn(error);
    if (turn === latest) say('That didn’t load. Check your connection and search again. Keywords need no model.');
  } finally {
    if (turn === latest) $('hits').classList.remove('old');
  }
}

ask.addEventListener('submit', (event) => { event.preventDefault(); search(); });
ask.addEventListener('change', (event) => { if (event.target.matches('select')) search(); });
$('samples').append(...samples.map((s) => {
  const button = el('button', '', s.question);
  button.type = 'button';
  button.addEventListener('click', () => { $('question').value = s.question; search(); });
  return el('li', '', button);
}));
$('question').value = samples[0].question;
search();

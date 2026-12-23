import data from './data.js';

const $ = (id) => document.getElementById(id);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const pct = (x) => (100 * x).toFixed(1).replace(/\.0$/, '') + '%';

/* ruler from 45% to 90% */
const LOW = 0.45, HIGH = 0.9;
const at = (x) => (x - LOW) / (HIGH - LOW);
const ruler = $('ruler');
for (const c of data.configs) {
  const tick = el('i');
  tick.style.left = `${100 * at(c.recall[0])}%`;
  ruler.append(tick);
}
const range = el('div', 'range');
const now = el('div', 'now');
ruler.prepend(range);
ruler.append(now);
const scale = el('div', 'scale');
scale.setAttribute('aria-hidden', 'true');
for (let v = 45; v <= 90; v += 15) scale.append(el('span', '', `${v}%`));
ruler.after(scale);

const form = $('build');
const ranked = [...data.configs].sort((a, b) => b.recall[0] - a.recall[0]);
function update() {
  const pick = Object.fromEntries(new FormData(form));
  const c = data.configs.find((x) => x.chunking === pick.chunking && x.retriever === pick.retriever && x.embedding === pick.embedding && x.rerank === (pick.rerank === 'yes'));
  const [mean, low, high] = c.recall;
  $('pct').textContent = pct(mean);
  $('say').textContent = 'of the evidence is in its top five passages';
  const place = ranked.filter((x) => x.recall[0] > mean + 1e-9).length + 1;
  $('rank').textContent = `${place === 1 ? 'Best' : `Number ${place}`} of 24, ${Math.round(c.ms)} ms per search`;
  range.style.transform = `translateX(${100 * at(low)}%) scaleX(${at(high) - at(low)})`;
  now.style.transform = `translateX(${at(mean) * ruler.clientWidth}px)`;
}
form.addEventListener('change', update);
form.addEventListener('submit', (e) => e.preventDefault());
addEventListener('resize', update);
update();

/* main set against the harder questions, both from zero */
const NAMES = { 'dense (baseline)': 'Meaning', BM25: 'Keywords', hybrid: 'Meaning and keywords', 'hybrid + reranker (best.yaml)': 'Both, then re-ordered' };
for (const row of data.heldout.filter((r) => NAMES[r.setup])) {
  const [hard] = row.heldout;
  const line = el('div', 'slope');
  const track = el('div', 'track');
  const bar = (className, left, width) => {
    const b = el('div', className);
    b.style.left = `${100 * left}%`;
    b.style.width = `${100 * width}%`;
    track.append(b);
  };
  bar('solid', 0, hard);
  bar('drop', hard, row.main - hard);
  for (const [value, className] of [[hard, 'v'], [row.main, 'v was']]) {
    const label = el('span', className, `${Math.round(100 * value)}%`);
    label.style.left = `${100 * value}%`;
    track.append(label);
  }
  line.append(el('span', '', NAMES[row.setup]), track);
  line.title = `First questions ${pct(row.main)}, harder questions ${pct(hard)}`;
  $('slopes').append(line);
}

const radios = [...document.querySelectorAll('input[name="lost"]')];
const matching = (value) => data.misses.filter((m) => !value || m.lost === value);
const TOP10 = {
  'ranked 6 to 10': 'The right passage came just below the top five.',
  'right page, wrong passage': 'It found the right page, but a different part of it.',
  'right page not in top 10': 'The right page was not in its top ten.',
};
function list() {
  const rows = matching(radios.find((r) => r.checked).value).map((m) => {
    const d = el('details');
    const body = el('div');
    const source = el('p');
    const link = el('a', '', `Kubernetes docs: ${m.page}`);
    link.href = `https://kubernetes.io/docs/${m.page}/`;
    source.append(link);
    body.append(el('p', 'where', TOP10[m.top10]), el('blockquote', '', m.quote.replace(/^\s*```.*\n?/gm, '')), el('p', '', `Expected answer: ${m.answer}`), source);
    d.append(el('summary', '', m.question), body);
    return d;
  });
  $('list').replaceChildren(...rows);
  $('list').scrollTop = 0;
}
radios.forEach((r) => {
  r.parentElement.querySelector('span').textContent = `(${matching(r.value).length})`;
  r.addEventListener('change', list);
});
list();

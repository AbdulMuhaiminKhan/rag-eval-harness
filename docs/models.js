// A worker, so the page stays usable while a model runs. Each model downloads the first time it is needed.
import { pipeline, AutoTokenizer, AutoModelForSequenceClassification } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';

const loading = {};
const progress = (which) => (p) => {
  if (p.status === 'progress' && p.file?.endsWith('.onnx')) postMessage({ progress: Math.round(p.progress), which });
};
const load = {
  embed: () => pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', { dtype: 'q8', progress_callback: progress('embed') }),
  rerank: async () => {
    const id = 'Xenova/ms-marco-MiniLM-L-6-v2';
    const [tokenizer, model] = await Promise.all([AutoTokenizer.from_pretrained(id),
      AutoModelForSequenceClassification.from_pretrained(id, { dtype: 'q8', progress_callback: progress('rerank') })]);
    return { tokenizer, model };
  },
};
const get = (which) => (loading[which] ??= load[which]().catch((error) => { delete loading[which]; throw error; }));

onmessage = async ({ data: { id, which, question, texts } }) => {
  try {
    const model = await get(which);
    if (which === 'embed') {
      const { data } = await model([question], { pooling: 'mean', normalize: true });
      postMessage({ id, result: Array.from(data) });
    } else {
      const inputs = model.tokenizer(texts.map(() => question), { text_pair: texts, padding: true, truncation: true });
      const { logits } = await model.model(inputs);
      postMessage({ id, result: Array.from(logits.data) });
    }
  } catch (error) {
    console.warn(error);
    postMessage({ id, error: String(error) });
  }
};

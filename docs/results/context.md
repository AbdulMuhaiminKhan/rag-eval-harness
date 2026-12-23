# Heading context and section chunks: main eval set

Grid: configs/context.yaml, 171 answerable questions. The held-out check is in [heldout.md](heldout.md).

| change | Δ recall@5 [95% CI] | Δ mrr@10 [95% CI] | Δ recall@5, hand-written [95% CI] | Δ recall@5, LLM-drafted [95% CI] |
|---|---|---|---|---|
| heading context, on dense | +0.053 [-0.003, +0.111] | +0.040 [+0.003, +0.078] | +0.067 [-0.044, +0.178] | +0.048 [-0.016, +0.119] |
| heading context, on BM25 | +0.018 [-0.020, +0.058] | +0.016 [-0.006, +0.041] | -0.022 [-0.100, +0.044] | +0.032 [-0.016, +0.079] |
| heading context, on hybrid | +0.047 [-0.006, +0.099] | +0.027 [-0.014, +0.071] | +0.089 [-0.022, +0.211] | +0.032 [-0.032, +0.095] |
| heading context, on hybrid + reranker | +0.029 [-0.012, +0.073] | +0.034 [-0.004, +0.071] | -0.022 [-0.133, +0.078] | +0.048 [+0.000, +0.095] |
| section instead of fixed chunks, on hybrid + reranker | +0.018 [-0.029, +0.061] | +0.015 [-0.030, +0.061] | +0.000 [-0.111, +0.111] | +0.024 [-0.024, +0.071] |
| section chunks and heading context, on hybrid + reranker | +0.038 [-0.015, +0.085] | +0.037 [-0.010, +0.085] | +0.033 [-0.078, +0.156] | +0.040 [-0.008, +0.087] |

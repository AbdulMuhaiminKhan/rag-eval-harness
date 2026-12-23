# Main eval set vs held-out questions (recall@5)

Means with 95% bootstrap confidence intervals over questions.

| setup | main eval set (n=171) | held-out (n=124) |
|---|---|---|
| dense (baseline) | 0.594 [0.52, 0.66] | 0.379 [0.29, 0.47] |
| BM25 | 0.722 [0.66, 0.79] | 0.363 [0.28, 0.44] |
| hybrid | 0.713 [0.65, 0.78] | 0.444 [0.35, 0.53] |
| hybrid + reranker (best.yaml) | 0.792 [0.73, 0.85] | 0.540 [0.45, 0.63] |
| hybrid + reranker, heading context | 0.822 [0.77, 0.87] | 0.516 [0.43, 0.60] |
| hybrid + reranker, section chunks | 0.810 [0.75, 0.87] | 0.573 [0.48, 0.65] |
| hybrid + reranker, section chunks and heading context | 0.830 [0.77, 0.88] | 0.556 [0.47, 0.65] |

Paired differences on the same questions, 95% CI:

| change | main eval set | held-out |
|---|---|---|
| best setup instead of dense | +0.199 [+0.129, +0.272] | +0.161 [+0.080, +0.250] |
| reranker on hybrid | +0.079 [+0.023, +0.135] | +0.097 [+0.016, +0.169] |
| BM25 instead of dense | +0.129 [+0.053, +0.208] | -0.016 [-0.113, +0.081] |
| hybrid instead of BM25 | -0.009 [-0.061, +0.044] | +0.081 [+0.008, +0.153] |
| heading context, best setup | +0.029 [-0.012, +0.073] | -0.024 [-0.089, +0.040] |
| section chunks, best setup | +0.018 [-0.029, +0.061] | +0.032 [-0.041, +0.113] |
| both, best setup | +0.038 [-0.015, +0.085] | +0.016 [-0.065, +0.105] |

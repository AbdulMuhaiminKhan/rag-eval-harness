"""Compare a grid on the main eval set and on the held-out questions: does a gain carry over?

    python scripts/heldout.py runs/context runs/context_heldout > docs/results/heldout.md
"""

import json
import sys
from pathlib import Path

from rageval.metrics import bootstrap_ci, paired_bootstrap_diff

M = "recall@5"
SETUPS = [
    ("dense (baseline)", "fixed__plain__dense"),
    ("BM25", "fixed__plain__bm25"),
    ("hybrid", "fixed__plain__hybrid"),
    ("hybrid + reranker (best.yaml)", "fixed__plain__hybrid-ce"),
    ("hybrid + reranker, heading context", "fixed__headings__hybrid-ce"),
    ("hybrid + reranker, section chunks", "section__plain__hybrid-ce"),
    ("hybrid + reranker, section chunks and heading context", "section__headings__hybrid-ce"),
]
CHANGES = [
    ("best setup instead of dense", "fixed__plain__dense", "fixed__plain__hybrid-ce"),
    ("reranker on hybrid", "fixed__plain__hybrid", "fixed__plain__hybrid-ce"),
    ("BM25 instead of dense", "fixed__plain__dense", "fixed__plain__bm25"),
    ("hybrid instead of BM25", "fixed__plain__bm25", "fixed__plain__hybrid"),
    ("heading context, best setup", "fixed__plain__hybrid-ce", "fixed__headings__hybrid-ce"),
    ("section chunks, best setup", "fixed__plain__hybrid-ce", "section__plain__hybrid-ce"),
    ("both, best setup", "fixed__plain__hybrid-ce", "section__headings__hybrid-ce"),
]


def load(run: Path, name: str) -> dict[str, float]:
    rows = map(json.loads, (run / name / "per_question.jsonl").read_text(encoding="utf-8").splitlines())
    return {r["qid"]: r[M] for r in rows if r["answerable"]}


def main() -> None:
    runs = [Path(p) for p in sys.argv[1:3]]
    n = [len(load(r, SETUPS[0][1])) for r in runs]
    print(f"# Main eval set vs held-out questions ({M})\n")
    print("Means with 95% bootstrap confidence intervals over questions.\n")
    print(f"| setup | main eval set (n={n[0]}) | held-out (n={n[1]}) |\n|---|---|---|")
    for label, name in SETUPS:
        cells = ["{:.3f} [{:.2f}, {:.2f}]".format(*bootstrap_ci(list(load(r, name).values()))) for r in runs]
        print(f"| {label} | {cells[0]} | {cells[1]} |")
    print("\nPaired differences on the same questions, 95% CI:\n")
    print("| change | main eval set | held-out |\n|---|---|---|")
    for label, a, b in CHANGES:
        cells = []
        for r in runs:
            x, y = load(r, a), load(r, b)
            cells.append("{:+.3f} [{:+.3f}, {:+.3f}]".format(
                *paired_bootstrap_diff([x[q] for q in sorted(x)], [y[q] for q in sorted(x)])))
        print(f"| {label} | {cells[0]} | {cells[1]} |")


if __name__ == "__main__":
    main()

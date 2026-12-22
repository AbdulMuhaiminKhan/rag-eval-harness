"""Paired comparisons that isolate one design choice at a time in an ablation run.

    python scripts/compare.py runs/ablation_full > docs/results/comparisons.md
    python scripts/compare.py runs/context --by-origin > docs/results/context.md

Each row changes one design choice and reports the mean per-question difference with a paired
bootstrap 95% CI. An interval that crosses 0 means the eval set cannot tell the two apart. Rows
whose configs aren't in the run are left out.
"""

import argparse
import json
from pathlib import Path

from rageval.metrics import paired_bootstrap_diff

PAIRS = [
    ("cross-encoder reranker, on dense", "fixed__dense__norerank__minilm", "fixed__dense__ce__minilm"),
    ("cross-encoder reranker, on hybrid", "fixed__hybrid__norerank__minilm",
     "fixed__hybrid__ce__minilm"),
    ("hybrid instead of dense", "fixed__dense__norerank__minilm", "fixed__hybrid__norerank__minilm"),
    ("hybrid instead of BM25", "fixed__bm25__norerank__minilm", "fixed__hybrid__norerank__minilm"),
    ("bge-small instead of MiniLM, dense", "fixed__dense__norerank__minilm",
     "fixed__dense__norerank__bge-small"),
    ("semantic instead of fixed chunks, dense", "fixed__dense__norerank__minilm",
     "semantic__dense__norerank__minilm"),
    ("semantic instead of fixed chunks, hybrid bge", "fixed__hybrid__norerank__bge-small",
     "semantic__hybrid__norerank__bge-small"),
    ("semantic instead of fixed chunks, best config", "fixed__hybrid__ce__minilm",
     "semantic__hybrid__ce__minilm"),
    # configs/context.yaml
    ("heading context, on dense", "fixed__plain__dense", "fixed__headings__dense"),
    ("heading context, on BM25", "fixed__plain__bm25", "fixed__headings__bm25"),
    ("heading context, on hybrid", "fixed__plain__hybrid", "fixed__headings__hybrid"),
    ("heading context, on hybrid + reranker", "fixed__plain__hybrid-ce", "fixed__headings__hybrid-ce"),
    ("section instead of fixed chunks, on hybrid + reranker", "fixed__plain__hybrid-ce",
     "section__plain__hybrid-ce"),
    ("section chunks and heading context, on hybrid + reranker", "fixed__plain__hybrid-ce",
     "section__headings__hybrid-ce"),
]
METRICS = ("recall@5", "mrr@10")


def load(run: Path, name: str) -> dict:
    rows = map(json.loads, (run / name / "per_question.jsonl").read_text(encoding="utf-8").split("\n")[:-1])
    return {r["qid"]: r for r in rows if r["answerable"]}


def main() -> None:
    """Print a Markdown table; with --json PATH also write the same numbers as JSON."""
    ap = argparse.ArgumentParser()
    ap.add_argument("run_dir", type=Path)
    ap.add_argument("--json", type=Path, default=None)
    ap.add_argument("--by-origin", action="store_true",
                    help="add recall@5 on hand-written and LLM-drafted questions separately")
    ap.add_argument("--questions", type=Path, default=Path("data/eval/questions.jsonl"))
    args = ap.parse_args()

    groups = [(f"Δ {m}", m, None) for m in METRICS]
    if args.by_origin:
        origin = {q["qid"]: q["origin"] for q in
                  map(json.loads, args.questions.read_text(encoding="utf-8").splitlines())}
        groups += [("Δ recall@5, hand-written", "recall@5", "hand"),
                   ("Δ recall@5, LLM-drafted", "recall@5", "llm")]
    print("| change | " + " | ".join(f"{title} [95% CI]" for title, _, _ in groups) + " |")
    print("|---|" + "---|" * len(groups))
    records = []
    for label, a, b in PAIRS:
        if not all((args.run_dir / name / "per_question.jsonl").exists() for name in (a, b)):
            continue
        base, new = load(args.run_dir, a), load(args.run_dir, b)
        cells, rec = [], {"change": label, "from": a, "to": b}
        for _, m, only in groups:
            qids = [q for q in sorted(base) if only is None or origin[q] == only]
            d, lo, hi = paired_bootstrap_diff([base[q][m] for q in qids], [new[q][m] for q in qids])
            cells.append(f"{d:+.3f} [{lo:+.3f}, {hi:+.3f}]")
            rec[m if only is None else f"{m} ({only})"] = {"diff": d, "ci_low": lo, "ci_high": hi}
        records.append(rec)
        print(f"| {label} | " + " | ".join(cells) + " |")
    if args.json:
        args.json.write_text(json.dumps(records, indent=2) + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()

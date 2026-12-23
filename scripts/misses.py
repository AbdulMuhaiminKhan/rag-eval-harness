"""Where does a setup lose the evidence: in the first search, or in the reranker?

    python scripts/misses.py runs/context_heldout/fixed__plain__hybrid-ce data/eval/heldout.jsonl

Takes the questions with no evidence in the top 5, repeats the first search without the reranker,
and checks whether an evidence passage was among its candidates.
"""

import json
import sys
from collections import Counter
from pathlib import Path

from rageval.config import Config
from rageval.dataset import load_questions
from rageval.ingest import load_corpus
from rageval.metrics import covers
from rageval.retrieval import Retriever


def main() -> None:
    run, questions = Path(sys.argv[1]), Path(sys.argv[2])
    cfg = Config.from_dict(json.loads((run / "summary.json").read_text(encoding="utf-8"))["config"])
    cfg.rerank.model = None
    qs, _ = load_questions(questions, load_corpus(Path(cfg.corpus)))
    by_id = {q.qid: q for q in qs}
    rows = map(json.loads, (run / "per_question.jsonl").read_text(encoding="utf-8").splitlines())
    missed = [r for r in rows if r["answerable"] and r["recall@5"] == 0]
    retriever = Retriever(cfg)
    counts: Counter = Counter()
    lines = []
    for r in missed:
        q = by_id[r["qid"]]
        found = any(covers(h.chunk, e) for h in retriever.candidates(q.question) for e in q.evidence)
        stage = "reranker" if found else "first search"
        place = ("ranked 6 to 10" if r["recall@10"] else
                 "right page, wrong passage" if r["doc_recall@10"] else "right page not in top 10")
        counts[place, stage] += 1
        lines.append(f"| {q.qid} | {q.type} | {place} | {stage} | {q.question} |")
    print(f"{len(missed)} of {len(qs)} questions have no evidence in the top 5.\n")
    print("| what the top 10 shows | lost in first search | lost in reranker |\n|---|---|---|")
    for place in ("ranked 6 to 10", "right page, wrong passage", "right page not in top 10"):
        print(f"| {place} | {counts[place, 'first search']} | {counts[place, 'reranker']} |")
    print("\n| qid | type | top 10 | lost in | question |\n|---|---|---|---|---|")
    print("\n".join(lines))


if __name__ == "__main__":
    main()

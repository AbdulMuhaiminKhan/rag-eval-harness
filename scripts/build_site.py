"""Write docs/data.js for the results page (docs/index.html) from the committed results.

python scripts/build_site.py
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "docs/results"


def main() -> None:
    ablation = json.loads((RESULTS / "ablation.json").read_text())
    configs = [
        {
            "chunking": c["chunking"],
            "retriever": c["retriever"],
            "rerank": c["rerank"] == "ce",
            "embedding": c["embedding"],
            "recall": [c["recall@5"][k] for k in ("mean", "ci_low", "ci_high")],
            "ms": c["p50_ms"],
        }
        for c in ablation["configs"]
    ]

    # | setup | 0.594 [0.52, 0.66] | 0.379 [0.29, 0.47] |
    cell = r"([\d.]+) \[([\d.]+), ([\d.]+)\]"
    heldout = [
        {"setup": m[1], "main": float(m[2]), "heldout": [float(x) for x in m.groups()[4:]]}
        for m in re.finditer(
            rf"^\| (.+?) \| {cell} \| {cell} \|$", (RESULTS / "heldout.md").read_text(), re.M
        )
    ]

    questions = {}
    for line in (ROOT / "data/eval/heldout.jsonl").read_text().splitlines():
        q = json.loads(line)
        questions[q["qid"]] = q
    misses = []
    row = r"^\| (c\d+) \| (\w+) \| (.+?) \| (first search|reranker) \| (.+?) \|$"
    for m in re.finditer(row, (RESULTS / "heldout_misses.md").read_text(), re.M):
        q = questions[m[1]]
        misses.append(
            {
                "question": q["question"],
                "answer": q["reference_answer"],
                "page": q["evidence"][0]["doc_id"],
                "quote": q["evidence"][0]["quote"],
                "top10": m[3],
                "lost": m[4],
            }
        )

    assert len(configs) == 24 and len(heldout) == 7 and len(misses) == 57
    data = {
        "answerable": ablation["num_answerable"],
        "configs": configs,
        "heldout": heldout,
        "misses": misses,
    }
    out = ROOT / "docs/data.js"
    out.write_text("export default " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    print(f"wrote {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

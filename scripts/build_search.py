"""Write docs/search/ for the live search on the results page.

    rageval ingest --ref $(cat data/CORPUS_COMMIT)   # makes data/processed/corpus.jsonl
    python scripts/build_search.py
    node scripts/embed_search.mjs                    # adds the vectors

Same pages and same 1,000-character pieces as configs/best.yaml, except for the generated API field
listings (reference/kubernetes-api). They are 40% of the text and would double the download.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from rageval.chunking import fixed_chunks
from rageval.ingest import load_corpus

ROOT = Path(__file__).resolve().parents[1]
SKIP = "reference/kubernetes-api"


def utf16(text: str) -> int:
    """Length as JavaScript counts it, so the page can slice with the same offsets."""
    return len(text.encode("utf-16-le")) // 2


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--corpus", type=Path, default=ROOT / "data/processed/corpus.jsonl")
    args = parser.parse_args()

    pages = []
    for doc in load_corpus(args.corpus).values():
        if doc.doc_id.startswith(SKIP):
            continue
        cuts = [[utf16(doc.text[:c.start]), utf16(doc.text[:c.end])] for c in fixed_chunks(doc, 1000, 150)]
        pages.append({"id": doc.doc_id, "title": doc.title, "text": doc.text, "cuts": cuts})
    out = ROOT / "docs/search/pages.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(pages, ensure_ascii=False, separators=(",", ":"))
    out.write_text(text, encoding="utf-8", newline="\n")
    pieces = sum(len(p["cuts"]) for p in pages)
    print(f"{len(pages)} pages, {pieces} pieces")


if __name__ == "__main__":
    main()

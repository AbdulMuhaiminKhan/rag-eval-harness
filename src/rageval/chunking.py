"""Chunkers. Every chunk keeps (doc_id, start, end) character offsets into the cleaned document,
which is how retrieval results are matched against gold evidence spans regardless of strategy.
"""

from __future__ import annotations

import re
from collections.abc import Callable, Iterable
from dataclasses import dataclass

import numpy as np

from .ingest import Document


@dataclass
class Chunk:
    chunk_id: str
    doc_id: str
    start: int
    end: int
    text: str
    context: str = ""  # where the chunk sits, e.g. "Service > Service type"

    @property
    def indexed_text(self) -> str:
        """What retrievers and rerankers see. Offsets always refer to ``text`` alone."""
        return f"{self.context}\n\n{self.text}" if self.context else self.text


def _make(doc: Document, start: int, end: int, i: int) -> Chunk:
    return Chunk(f"{doc.doc_id}#{i}", doc.doc_id, start, end, doc.text[start:end])


def fixed_chunks(doc: Document, size: int = 1000, overlap: int = 150) -> list[Chunk]:
    """Sliding character windows, with boundaries nudged back to the nearest whitespace."""
    text, n = doc.text, len(doc.text)
    chunks, start, i = [], 0, 0
    while start < n:
        end = min(start + size, n)
        if end < n:
            ws = text.rfind("\n", start + size // 2, end)
            if ws == -1:
                ws = text.rfind(" ", start + size // 2, end)
            if ws != -1:
                end = ws
        chunks.append(_make(doc, start, end, i))
        i += 1
        if end >= n:
            break
        nxt = max(end - overlap, start + 1)
        sp = text.find(" ", nxt, end)  # avoid starting mid-word
        start = sp + 1 if sp != -1 else nxt
    return chunks


_SENT_END = re.compile(r"(?<=[.!?])\s+(?=[A-Z0-9`])")


def _units(text: str, max_unit: int) -> list[tuple[int, int]]:
    """Split into paragraph units, breaking long paragraphs on sentence boundaries."""
    units = []
    for m in re.finditer(r"[^\n](?:.|\n(?!\n))*", text):
        s, e = m.start(), m.end()
        if e - s <= max_unit:
            units.append((s, e))
            continue
        cur = s
        for sm in _SENT_END.finditer(text, s, e):
            if sm.start() - cur >= max_unit // 2:
                units.append((cur, sm.start()))
                cur = sm.end()
        units.append((cur, e))
    return units


def semantic_chunks(
    doc: Document,
    embed: Callable[[list[str]], np.ndarray],
    breakpoint_percentile: float = 85.0,
    min_size: int = 300,
    max_size: int = 1500,
) -> list[Chunk]:
    """Group adjacent paragraphs, starting a new chunk where the embedding distance between
    neighbours is in the top (100 - percentile)% for this document, or the size cap is hit."""
    units = _units(doc.text, max_unit=max_size // 2)
    if len(units) <= 1:
        return [_make(doc, 0, len(doc.text), 0)] if doc.text else []
    vecs = embed([doc.text[s:e] for s, e in units])
    dist = 1.0 - np.sum(vecs[:-1] * vecs[1:], axis=1)  # vectors are L2-normalised
    threshold = np.percentile(dist, breakpoint_percentile)

    chunks, cur_start, i = [], units[0][0], 0
    for j in range(1, len(units)):
        prev_end, (s, e) = units[j - 1][1], units[j]
        size_so_far = prev_end - cur_start
        if (dist[j - 1] >= threshold and size_so_far >= min_size) or e - cur_start > max_size:
            chunks.append(_make(doc, cur_start, prev_end, i))
            i += 1
            cur_start = s
    chunks.append(_make(doc, cur_start, units[-1][1], i))
    return chunks


@dataclass
class Heading:
    start: int  # offset of the heading line
    level: int
    title: str


_FENCE = re.compile(r"\s*(`{3,}|~{3,})(.*)")
_HEADING = re.compile(r"(#{1,6})\s+(.*?)\s*(?:\{#[^}]*\})?\s*$")


def headings(text: str) -> list[Heading]:
    """Markdown headings in order, ignoring ``#`` comments inside fenced code blocks."""
    out, pos, fence = [], 0, None
    for line in text.split("\n"):
        f = _FENCE.match(line)
        if fence:
            # A fence closes with the same character, at least as long, and nothing after it.
            if f and f[1][0] == fence[0] and len(f[1]) >= len(fence) and not f[2].strip():
                fence = None
        elif f:
            fence = f[1]
        elif h := _HEADING.match(line):
            out.append(Heading(pos, len(h[1]), h[2]))
        pos += len(line) + 1
    return out


def section_chunks(doc: Document, size: int = 1000, overlap: int = 150, min_size: int = 300
                   ) -> list[Chunk]:
    """Split at headings, so a chunk doesn't mix the end of one topic with the start of the next.
    Sections shorter than ``min_size`` are joined to the following one when both fit in ``size``;
    sections longer than ``size`` are cut into overlapping windows like ``fixed_chunks``."""
    n = len(doc.text)
    bounds = sorted({0, *(h.start for h in headings(doc.text)), n})
    sections: list[tuple[int, int]] = []
    for s, e in zip(bounds, bounds[1:]):
        if sections and sections[-1][1] - sections[-1][0] < min_size and e - sections[-1][0] <= size:
            sections[-1] = (sections[-1][0], e)
        else:
            sections.append((s, e))
    chunks: list[Chunk] = []
    for s, e in sections:
        part = Document(doc.doc_id, doc.title, doc.url, doc.text[s:e].rstrip())
        for c in fixed_chunks(part, size, overlap):
            chunks.append(_make(doc, s + c.start, s + c.end, len(chunks)))
    return chunks


def add_context(doc: Document, chunks: list[Chunk], mode: str) -> None:
    """Set each chunk's ``context``: the page title, or the title plus the headings it sits under."""
    if mode == "none":
        return
    if mode not in ("title", "headings"):
        raise ValueError(f"unknown chunk context: {mode}")
    heads = headings(doc.text) if mode == "headings" else []
    for c in chunks:
        path: list[Heading] = []
        for h in heads:
            if h.start > c.start:
                break
            path = [p for p in path if p.level < h.level] + [h]
        c.context = " > ".join([doc.title, *(h.title for h in path)])


def chunk_corpus(docs: Iterable[Document], strategy: str, params: dict,
                 embed: Callable[[list[str]], np.ndarray] | None = None,
                 context: str = "none") -> list[Chunk]:
    out: list[Chunk] = []
    for d in docs:
        if strategy == "fixed":
            chunks = fixed_chunks(d, **params)
        elif strategy == "section":
            chunks = section_chunks(d, **params)
        elif strategy == "semantic":
            if embed is None:
                raise ValueError("semantic chunking needs an embedding function")
            chunks = semantic_chunks(d, embed, **params)
        else:
            raise ValueError(f"unknown chunking strategy: {strategy}")
        add_context(d, chunks, context)
        out.extend(chunks)
    return out

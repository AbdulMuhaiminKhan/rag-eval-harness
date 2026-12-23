from pathlib import Path

import numpy as np

from rageval.chunking import chunk_corpus, fixed_chunks, headings, section_chunks, semantic_chunks
from rageval.config import Config, expand_grid
from rageval.ingest import Document, clean_markdown, path_to_doc_id
from rageval.retrieval import Hit, rrf

TEXT = ("Kubernetes runs containers. " * 40 + "\n\n" + "A Service exposes Pods. " * 40).strip()
DOC = Document("concepts/x", "X", "", TEXT)


def test_fixed_chunks_offsets_match_text():
    chunks = fixed_chunks(DOC, size=300, overlap=50)
    assert chunks[0].start == 0 and chunks[-1].end == len(TEXT)
    for c in chunks:
        assert TEXT[c.start:c.end] == c.text
        assert len(c.text) <= 300
    for a, b in zip(chunks, chunks[1:]):
        assert b.start < a.end  # overlapping windows


def test_semantic_chunks_split_on_topic_change():
    def fake_embed(texts):
        v = np.array([[1.0, 0.0] if "containers" in t else [0.0, 1.0] for t in texts])
        return v

    chunks = semantic_chunks(DOC, fake_embed, breakpoint_percentile=50, min_size=10,
                             max_size=5000)
    assert len(chunks) == 2
    assert "Service" not in chunks[0].text and "containers" not in chunks[1].text


def test_clean_markdown_strips_hugo_and_links():
    raw = ('---\ntitle: Pods\n---\n<!-- c -->\n{{< note >}}\nSee [the docs](/x) about '
           '{{< glossary_tooltip text="Pods" term_id="pod" >}}.\n{{< /note >}}\n')
    meta, text = clean_markdown(raw)
    assert meta["title"] == "Pods"
    assert text == "See the docs about Pods."


def test_doc_ids():
    assert path_to_doc_id(Path("concepts/workloads/pods/_index.md")) == "concepts/workloads/pods"
    assert path_to_doc_id(Path("tasks/run.md")) == "tasks/run"


def test_rrf_prefers_items_in_both_lists():
    from rageval.chunking import Chunk

    a, b, c = (Chunk(i, "d", 0, 1, i) for i in "abc")
    fused = rrf([[Hit(a, 1), Hit(b, 1)], [Hit(b, 1), Hit(c, 1)]], k=60, n=3)
    assert fused[0].chunk.chunk_id == "b"


def test_ablation_grid_expands():
    cfgs = expand_grid(Path(__file__).parents[1] / "configs" / "ablation.yaml")
    assert len(cfgs) == 24
    assert len({c.name for c in cfgs}) == 24


def test_clean_markdown_fills_versions_and_keeps_placeholders():
    raw = ('{{% heading "prerequisites" %}}\nUpgrade to {{< skew currentVersion >}} from '
           '{{< skew currentVersionAddMinor -1 >}}. Like a {{< glossary_tooltip '
           'term_id="deployment" >}}, run `kubectl get pod <pod-name>`.<br/> a&#58;b')
    _, text = clean_markdown(raw, version="v1.37")
    assert text == ("Before you begin\nUpgrade to 1.37 from 1.36. Like a deployment, "
                    "run `kubectl get pod <pod-name>`. a:b")


PAGE = """Intro to the page.

## Install {#install}

```bash
# not a heading
kubectl version
```

""" + "Install text. " * 40 + """

### On Linux

""" + "Linux text. " * 40 + """

## Remove

""" + "Remove text. " * 40
PAGE_DOC = Document("tasks/tool", "Tool", "", PAGE)


def test_headings_skip_code_comments_and_anchors():
    assert [(h.level, h.title) for h in headings(PAGE)] == [
        (2, "Install"), (3, "On Linux"), (2, "Remove")]
    for h in headings(PAGE):
        assert PAGE[h.start:].startswith("#" * h.level + " " + h.title)


def test_headings_only_close_on_a_matching_fence():
    text = "````md\n```\n# inside\n```\n# inside\n````\n# outside"
    assert [h.title for h in headings(text)] == ["outside"]


def test_section_chunks_do_not_cross_headings():
    chunks = section_chunks(PAGE_DOC, size=600, overlap=50, min_size=100)
    for c in chunks:
        assert PAGE[c.start:c.end] == c.text and len(c.text) <= 600
        topics = [t for t in ("Install text", "Linux text", "Remove text") if t in c.text]
        assert len(topics) <= 1
    assert len({c.chunk_id for c in chunks}) == len(chunks)


def test_section_chunks_cover_all_text():
    for doc in (PAGE_DOC, DOC):
        covered = set()
        for c in section_chunks(doc):
            covered.update(range(c.start, c.end))
        missed = [ch for i, ch in enumerate(doc.text) if i not in covered]
        assert not "".join(missed).strip()


def test_context_is_the_heading_path():
    chunks = chunk_corpus([PAGE_DOC], "section", {"size": 600, "overlap": 50}, context="headings")
    by_topic = {t: next(c for c in chunks if t in c.text)
                for t in ("Install text", "Linux text", "Remove text")}
    assert by_topic["Linux text"].context == "Tool > Install > On Linux"
    assert by_topic["Remove text"].context == "Tool > Remove"  # leaves the Install section
    c = by_topic["Remove text"]
    assert c.indexed_text == f"Tool > Remove\n\n{c.text}"
    assert PAGE[c.start:c.end] == c.text  # evidence offsets ignore the context


def test_context_changes_the_chunk_key_only_when_used():
    plain = Config.from_dict({"chunking": {"strategy": "fixed"}})
    titled = Config.from_dict({"chunking": {"strategy": "fixed", "context": "title"}})
    assert plain.chunk_key() != titled.chunk_key()
    assert chunk_corpus([DOC], "fixed", {})[0].indexed_text == chunk_corpus([DOC], "fixed", {})[0].text

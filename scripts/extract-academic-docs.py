#!/usr/bin/env python3
"""Extract academic PDFs into clean Markdown for AI agents.

Generates structured Markdown versions, executive summaries and a BibTeX file
for the documents hosted in ``public/assets``. Uses PyMuPDF (``fitz``).
"""

from __future__ import annotations

import re
import sys
import unicodedata
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "public" / "assets"
DOCS_DIR = ASSETS_DIR / "docs"
RESEARCH_DIR = ROOT / "public" / "research"
BASE_URL = "https://haritzmedina.com"
CANONICAL_PAGE = f"{BASE_URL}/research/"

LIGATURES = {
    "\ufb00": "ff",
    "\ufb01": "fi",
    "\ufb02": "fl",
    "\ufb03": "ffi",
    "\ufb04": "ffl",
    "\ufb05": "st",
    "\ufb06": "st",
}

BULLET_RE = re.compile(r"^(?:[\u2022\u25aa\u25ab\u25e6\uf075\uf097\uf0b7\u2023\u2043]|[-*])\s*")


# ---------------------------------------------------------------------------
# Generic text helpers
# ---------------------------------------------------------------------------


def normalize_text(text: str) -> str:
    """Normalise ligatures, spaces and control characters."""
    for src, dst in LIGATURES.items():
        text = text.replace(src, dst)
    text = text.replace("\u00a0", " ").replace("\u00ad", "")
    text = text.replace("\u2019", "'").replace("\u2018", "'")
    text = text.replace("\u201c", '"').replace("\u201d", '"')
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", " ", text)
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()


def fold(text: str) -> str:
    """Case- and accent-insensitive form used for matching headings."""
    text = normalize_text(text).lower()
    text = unicodedata.normalize("NFKD", text)
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    text = re.sub(r"\s+", " ", text)
    return text.strip()


# Legitimate hyphenated compounds whose hyphen sits at a PDF line break.
COMPOUND_FIXES = {
    "readingwriting": "reading-writing",
    "colorcoded": "color-coded",
    "colorcoding": "color-coding",
    "codebookbased": "codebook-based",
    "teambased": "team-based",
    "moodleintegrated": "Moodle-integrated",
    "endusers": "end-users",
    "enduser": "end-user",
    "thirdpartyimplemented": "third-party-implemented",
    "thirdparty": "third-party",
    "peerreviewed": "peer-reviewed",
    "peerreviewing": "peer-reviewing",
    "selfmotivation": "self-motivation",
    "socialscience": "social-science",
    "studentfeedback": "student-feedback",
    "highorder": "high-order",
    "innerouter": "inner-outer",
    "largerscale": "larger-scale",
    "metarequirements": "meta-requirements",
    "metareviewers": "meta-reviewers",
    "miningassisted": "mining-assisted",
    "nonfunctional": "non-functional",
    "notetaking": "note-taking",
    "organizationdominant": "organization-dominant",
    "proofof": "proof-of",
    "welleducated": "well-educated",
    "wellwritten": "well-written",
    "writingcenter": "writing-center",
    "interactionoriented": "Interaction-oriented",
    "fitnessfor": "fitness-for",
    "urladdressable": "URL-addressable",
    "annotationas": "annotation-as",
    "alreadygraded": "already-graded",
    "brandnew": "brand-new",
}


def fix_compounds(text: str) -> str:
    for wrong, right in COMPOUND_FIXES.items():
        pattern = re.compile(
            rf"(?<![A-Za-zÀ-ÖØ-öø-ÿ]){re.escape(wrong)}(?![A-Za-zÀ-ÖØ-öø-ÿ])",
            re.IGNORECASE,
        )
        text = pattern.sub(right, text)
    return text


def join_lines(acc: str, nxt: str) -> str:
    """Join two wrapped lines, undoing end-of-line hyphenation."""
    if not acc:
        return nxt
    a = acc.rstrip()
    b = nxt.lstrip()
    if not b:
        return a
    if a.endswith("-") and len(a) > 1 and a[-2].isalpha():
        token = a.rsplit(" ", 1)[-1]
        if "-" in token[:-1]:
            # Already a multi-hyphen compound (e.g. "time-to-"): keep the hyphen.
            return a + b
        if b[0].islower():
            return a[:-1] + b
        return a + b
    if a.endswith("/") and b[:1].isalnum():
        return a + b
    if b[:1].isalnum() and re.search(r"(?:https?://|www\.)\S*[./]$", a):
        return a + b
    return a + " " + b


def yaml_quote(value: str) -> str:
    value = value.replace("\\", "\\\\").replace('"', '\\"')
    return f'"{value}"'


def yaml_frontmatter(
    *,
    title: str,
    author: str,
    document_type: str,
    language: str,
    pages: int,
    source_pdf: str,
) -> str:
    return "\n".join(
        [
            "---",
            f"title: {yaml_quote(title)}",
            f"author: {yaml_quote(author)}",
            f"document_type: {document_type}",
            f"language: {language}",
            f"pages: {pages}",
            f"source_pdf: {BASE_URL}/assets/{source_pdf}",
            f"canonical_page: {CANONICAL_PAGE}",
            "---",
            "",
        ]
    )


def write_utf8(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content.rstrip() + "\n", encoding="utf-8", newline="\n")


# ---------------------------------------------------------------------------
# PyMuPDF helpers: theses
# ---------------------------------------------------------------------------


def get_page_blocks(page: fitz.Page) -> list[dict]:
    """Return text blocks with visual lines (same-y fragments merged)."""
    blocks: list[dict] = []
    data = page.get_text("dict")
    for bi, block in enumerate(data["blocks"]):
        if block.get("type") != 0:
            continue
        fragments = []
        for line in block["lines"]:
            txt = "".join(span["text"] for span in line["spans"])
            if not txt.strip():
                continue
            size = max(
                (span["size"] for span in line["spans"] if span["text"].strip()),
                default=0.0,
            )
            fragments.append({"text": txt, "bbox": list(line["bbox"]), "size": size})
        # Cluster line fragments into visual rows by vertical centre.
        fragments.sort(
            key=lambda r: ((r["bbox"][1] + r["bbox"][3]) / 2, r["bbox"][0])
        )
        rows: list[dict] = []
        for frag in fragments:
            cy = (frag["bbox"][1] + frag["bbox"][3]) / 2
            if rows and abs(cy - rows[-1]["cy"]) <= 4:
                rows[-1]["frags"].append(frag)
                count = len(rows[-1]["frags"])
                rows[-1]["cy"] = (rows[-1]["cy"] * (count - 1) + cy) / count
            else:
                rows.append({"cy": cy, "frags": [frag]})
        visual: list[dict] = []
        for row in rows:
            frags = sorted(row["frags"], key=lambda r: r["bbox"][0])
            text = ""
            prev_x1 = None
            for frag in frags:
                if prev_x1 is not None:
                    gap = frag["bbox"][0] - prev_x1
                    if gap > 1.5 and not text.endswith(" ") and not frag["text"].startswith(" "):
                        text += " "
                text += frag["text"]
                prev_x1 = frag["bbox"][2]
            visual.append(
                {
                    "text": text,
                    "bbox": [
                        min(f["bbox"][0] for f in frags),
                        min(f["bbox"][1] for f in frags),
                        max(f["bbox"][2] for f in frags),
                        max(f["bbox"][3] for f in frags),
                    ],
                    "size": max(f["size"] for f in frags),
                }
            )
        visual.sort(key=lambda r: (round(r["bbox"][1]), r["bbox"][0]))
        for vis in visual:
            vis["text"] = normalize_text(vis["text"])
        visual = [vis for vis in visual if vis["text"]]
        if visual:
            blocks.append({"block_idx": bi, "bbox": list(block["bbox"]), "lines": visual})
    blocks.sort(key=lambda b: (round(b["bbox"][1]), round(b["bbox"][0])))
    return blocks


def clean_thesis_page(
    page: fitz.Page, header_max_y1: float, footer_min_y0: float
) -> list[dict]:
    """Strip running headers, footers and isolated page numbers."""
    out: list[dict] = []
    for block in get_page_blocks(page):
        lines = []
        for line in block["lines"]:
            y0, y1 = line["bbox"][1], line["bbox"][3]
            if y1 <= header_max_y1 or y0 >= footer_min_y0:
                continue
            if re.fullmatch(r"\d{1,4}", line["text"]) and (
                y0 < 140 or y1 > page.rect.height - 100
            ):
                continue
            lines.append(line)
        if lines:
            out.append({"block_idx": block["block_idx"], "bbox": block["bbox"], "lines": lines})
    return out


def paragraphs_from_block(block: dict) -> list[str]:
    """Reconstruct paragraphs from a block of visual lines."""
    lines = [line for line in block["lines"] if line["text"]]
    if not lines:
        return []
    groups: list[list[dict]] = []
    group: list[dict] = []
    base_x = min(line["bbox"][0] for line in lines)
    max_x = max(line["bbox"][2] for line in lines)
    column_width = max(1.0, max_x - base_x)

    for line in lines:
        raw = line["text"]
        bullet_match = BULLET_RE.match(raw)
        is_bullet = bool(bullet_match) and (
            raw.lstrip()[0] not in "-*" or re.match(r"^[-*]\s+", raw.lstrip()) is not None
        )
        text = normalize_text(BULLET_RE.sub("", raw)) if is_bullet else raw
        if group:
            prev = group[-1]
            new_para = False
            if is_bullet:
                new_para = True
            prev_text = prev["text"].rstrip()
            prev_short = (prev["bbox"][2] - base_x) < 0.8 * column_width
            indented = line["bbox"][0] > base_x + 6
            if indented and (
                prev_text.endswith((".", ":", "?", "!", '."', ".'"))
                or prev_short
            ):
                new_para = True
            gap = line["bbox"][1] - prev["bbox"][3]
            if gap > 1.2 * max(line["size"], prev["size"], 1.0):
                new_para = True
            if new_para:
                groups.append(group)
                group = []
        group.append({"text": text, "bbox": line["bbox"], "bullet": is_bullet, "size": line["size"]})
    if group:
        groups.append(group)

    result: list[str] = []
    for grp in groups:
        is_bullet = bool(grp[0].get("bullet"))
        text = ""
        for item in grp:
            text = join_lines(text, item["text"])
        text = fix_compounds(normalize_text(text))
        if not text:
            continue
        if is_bullet:
            text = "- " + text
        result.append(text)
    return result


HEADING_NUMBER_RE = re.compile(r"^(?:([A-Z])\.)?(\d+(?:\.\d+)*)\.?\s+")
FUZZY_STOPWORDS = {
    "a", "an", "the", "of", "for", "and", "on", "to", "in", "with",
    "based", "upon", "acting", "using", "via", "by",
}


def split_heading_number(text: str) -> tuple[str, str]:
    m = HEADING_NUMBER_RE.match(text)
    if not m:
        return "", text
    prefix = (f"{m.group(1)}." if m.group(1) else "") + m.group(2)
    return prefix, text[m.end() :]


def heading_match_candidates(joined_folded: str) -> list[str]:
    candidates = [joined_folded]
    m = re.match(r"^(?:[a-z]\.)?\d+(?:\.\d+)*\.?\s+(.*)$", joined_folded)
    if m:
        candidates.append(m.group(1).strip())
    return candidates


def title_tokens(text: str) -> set[str]:
    text = split_heading_number(normalize_text(text))[1]
    text = fold(text)
    tokens = re.findall(r"[a-z0-9&']+", text)
    return {tok for tok in tokens if tok not in FUZZY_STOPWORDS and len(tok) > 1}


def fuzzy_cover(title: str, candidate: str) -> float:
    wanted = title_tokens(title)
    if not wanted:
        return 0.0
    got = title_tokens(candidate)
    if not got or len(got) > len(wanted) + 6:
        return 0.0
    coverage = len(wanted & got) / len(wanted)
    if coverage >= 0.85:
        return coverage
    wanted_long = {tok for tok in wanted if len(tok) > 2}
    if len(wanted_long) >= 2:
        long_cov = len(wanted_long & got) / len(wanted_long)
        if long_cov >= 0.85 and coverage >= 0.6:
            return max(coverage, long_cov)
    return coverage


def render_toc_markdown(toc: list[list], *, include_index_entries: bool = False) -> str:
    """Render a PDF outline (``doc.get_toc()``) as nested Markdown list."""
    lines: list[str] = []
    for level, title, page in toc:
        title = normalize_text(title)
        if not include_index_entries and re.match(r"^(?:[ií]ndice)\b", fold(title)):
            continue
        indent = "  " * max(0, level - 1)
        lines.append(f"{indent}- {title} (PDF p. {page})")
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# PyMuPDF helpers: slides
# ---------------------------------------------------------------------------

SLIDE_BULLET_RE = re.compile(r"^[\u25aa\u25ab\u2022\u25e6\uf075\uf097\uf0b7\u2023\u2043]\s*")


def _slide_footer_filter(config: dict):
    kind = config["footer_style"]

    def should_skip(text: str, bbox: list[float], width: float, height: float) -> bool:
        y0 = bbox[1]
        x0 = bbox[0]
        if kind == "phd":
            if re.fullmatch(r"\d{1,3}", text) and y0 > height * 0.78 and x0 > width * 0.82:
                return True
        elif kind == "master":
            if y0 > height - 38 and (
                re.fullmatch(r"\d{1,3}", text)
                or text.startswith("SheetChat - Haritz Medina")
                or re.fullmatch(r"[\d\s|]+", text)
            ):
                return True
        elif kind == "bachelor":
            if y0 > height - 38 and re.fullmatch(r"\d{1,3}", text):
                return True
        return False

    return should_skip


def extract_slide_items(page: fitz.Page, config: dict) -> list[dict]:
    width, height = page.rect.width, page.rect.height
    skip_line = _slide_footer_filter(config)
    blocks = get_page_blocks(page)
    raw_lines: list[dict] = []
    for block in blocks:
        for line in block["lines"]:
            text = line["text"].strip()
            if not text:
                continue
            if skip_line(text, line["bbox"], width, height):
                continue
            if line["size"] < 7.5 and re.fullmatch(r"[\d\W]+", text):
                continue
            bullet_match = SLIDE_BULLET_RE.match(text)
            is_bullet = bool(bullet_match)
            if is_bullet:
                text = text[bullet_match.end() :].strip()
            if not text:
                continue
            raw_lines.append(
                {
                    "text": text,
                    "bullet": is_bullet,
                    "size": line["size"],
                    "x0": line["bbox"][0],
                    "x1": line["bbox"][2],
                    "y0": line["bbox"][1],
                    "y1": line["bbox"][3],
                }
            )

    items: list[dict] = []
    last_line = None
    for line in raw_lines:
        if (
            items
            and last_line is not None
            and not line["bullet"]
            and not items[-1]["bullet"]
            and abs(line["y0"] - last_line["y0"]) <= 4
            and -2 <= line["x0"] - last_line["x1"] <= 20
        ):
            items[-1]["text"] = join_lines(items[-1]["text"], line["text"])
            last_line = line
            continue
        new_item = True
        if items and last_line is not None:
            numbered = bool(re.match(r"^\d+\.\s", line["text"]))
            tight = line["y0"] - last_line["y1"] <= 4.5
            below = line["y0"] > last_line["y0"] + 2
            aligned = line["x0"] >= last_line["x0"] - 8
            size_drop = line["size"] < last_line["size"] * 0.8
            if (
                not line["bullet"]
                and not numbered
                and tight
                and below
                and aligned
                and not size_drop
            ):
                new_item = False
        if new_item:
            items.append(
                {
                    "text": line["text"],
                    "bullet": line["bullet"],
                    "start_x": line["x0"],
                    "size": line["size"],
                }
            )
        else:
            items[-1]["text"] = join_lines(items[-1]["text"], line["text"])
        last_line = line

    # Compute indentation levels for bullet items based on their x position.
    bullet_xs = sorted({round(item["start_x"]) for item in items if item["bullet"]})
    levels: list[float] = []
    for x in bullet_xs:
        if not levels or x - levels[-1] > 20:
            levels.append(x)
    for item in items:
        if item["bullet"]:
            lvl = 0
            for i, base in enumerate(levels):
                if item["start_x"] >= base - 2:
                    lvl = i
            item["level"] = min(lvl, 2)
    return items


def render_slide_body(items: list[dict]) -> str:
    lines: list[str] = []
    for item in items:
        text = fix_compounds(normalize_text(item["text"]))
        if not text:
            continue
        if item["bullet"]:
            indent = "  " * item.get("level", 0)
            lines.append(f"{indent}- {text}")
        else:
            lines.append(text)
    return "\n".join(lines)


def build_slides_markdown(key: str, config: dict) -> dict:
    pdf_path = ASSETS_DIR / config["pdf"]
    doc = fitz.open(pdf_path)
    parts = [
        yaml_frontmatter(
            title=config["title"],
            author=config["author"],
            document_type="presentation",
            language=config["language"],
            pages=len(doc),
            source_pdf=config["pdf"],
        ).rstrip("\n"),
        "",
        f"# {config['title']}",
        "",
    ]
    stats = []
    for pno in range(1, len(doc) + 1):
        page = doc[pno - 1]
        items = extract_slide_items(page, config)
        body = render_slide_body(items)
        stripped = body.strip()
        if not stripped:
            body = f"[Slide {pno} — visual/diagram slide]"
        elif len(stripped) < config["low_text_threshold"]:
            body = f"{stripped}\n\n[Slide {pno} — visual/diagram slide]"
        parts.append(f"## Slide {pno}")
        parts.append(body)
        parts.append("")
        stats.append((pno, len(stripped), stripped[:60]))
    markdown = "\n".join(parts).strip() + "\n"
    write_utf8(DOCS_DIR / config["md"], markdown)
    return {"doc": doc, "markdown": markdown, "stats": stats}


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

SLIDES = {
    "phd": {
        "pdf": "PhD_Dissertation_ppt.pdf",
        "md": "phd-dissertation-slides.md",
        "title": "Harnessing customization in Web Annotation: A Software Product Line approach — PhD Dissertation Slides",
        "author": "Haritz Medina",
        "language": "en",
        "footer_style": "phd",
        "low_text_threshold": 50,
    },
    "master": {
        "pdf": "MasterPPT.pdf",
        "md": "master-slides.md",
        "title": "SheetChat — Generación de chatbots a partir de hojas de cálculo — Master's Thesis Slides",
        "author": "Haritz Medina",
        "language": "es",
        "footer_style": "master",
        "low_text_threshold": 50,
    },
    "bachelor": {
        "pdf": "BachelorPPT.pdf",
        "md": "bachelor-slides.md",
        "title": "Editor específico para extensiones de aumentación web — Bachelor's Thesis Slides",
        "author": "Haritz Medina Camacho",
        "language": "es",
        "footer_style": "bachelor",
        "low_text_threshold": 50,
    },
}


THESES = {
    "phd": {
        "pdf": "PhD_Thesis.pdf",
        "md": "phd-thesis.md",
        "summary": "phd-thesis-summary.md",
        "title": "Harnessing customization in Web Annotation: A Software Product Line approach",
        "author": "Haritz Medina Camacho",
        "document_type": "phd_thesis",
        "language": "en",
        "body_size": 10.0,
        "header_max_y1": 115,
        "footer_min_y0": 680,
        "skip_pages": {1, 2} | set(range(13, 26)),
        "manual_headings": {
            3: [(1, "Funding")],
            4: [(1, "Resumen")],
            12: [(1, "Summary")],
        },
        "toc_insert_page": 26,
    },
    "master": {
        "pdf": "MasterThesis.pdf",
        "md": "master-thesis.md",
        "summary": "master-thesis-summary.md",
        "title": "SheetChat — Generación de chatbots a partir de hojas de cálculo",
        "author": "Haritz Medina",
        "document_type": "master_thesis",
        "language": "es",
        "body_size": 12.0,
        "header_max_y1": 105,
        "footer_min_y0": 770,
        "skip_pages": {1, 2} | set(range(4, 13)),
        "toc_insert_page": 13,
    },
    "bachelor": {
        "pdf": "BachelorThesis.pdf",
        "md": "bachelor-thesis.md",
        "summary": "bachelor-thesis-summary.md",
        "title": "Editor específico para extensiones de aumentación web",
        "author": "Haritz Medina Camacho",
        "document_type": "bachelor_thesis",
        "language": "es",
        "body_size": 12.0,
        "header_max_y1": 105,
        "footer_min_y0": 770,
        "skip_pages": {1, 2} | set(range(4, 15)),
        "toc_insert_page": 15,
    },
}


def extract_thesis(config: dict) -> dict:
    """Extract clean Markdown sections from a thesis PDF using its outline."""
    pdf_path = ASSETS_DIR / config["pdf"]
    doc = fitz.open(pdf_path)
    toc = doc.get_toc()
    body_size = config["body_size"]

    by_page: dict[int, list[tuple[int, int, str, int]]] = {}
    for idx, (level, title, page) in enumerate(toc):
        by_page.setdefault(page, []).append((idx, level, title, page))

    manual = config.get("manual_headings", {})
    skip_pages = set(config.get("skip_pages", []))
    toc_insert_page = config.get("toc_insert_page")

    sections: list[tuple] = []
    recent_headings: list[dict] = []
    unmatched: list[tuple[int, int, str]] = []
    last_para_idx: int | None = None
    last_para_page: int | None = None
    pending_hyphen_idx: int | None = None

    def add_heading(page_no: int, level: int, text: str) -> None:
        sections.append(("heading", level, text))
        recent_headings.append(
            {"page": page_no, "index": len(sections) - 1, "level": level, "text": text}
        )

    for pno in range(1, len(doc) + 1):
        if pno in skip_pages:
            continue
        page = doc[pno - 1]
        raw_blocks = clean_thesis_page(page, config["header_max_y1"], config["footer_min_y0"])
        lines: list[dict] = []
        for block in raw_blocks:
            for line in block["lines"]:
                line["_idx"] = len(lines)
                lines.append(line)
        if not lines:
            continue

        consumed: set[int] = set()
        heading_slots: dict[int, list[tuple[int, str]]] = {}

        # Manual headings for pages outside the PDF outline (front matter).
        for level, title in manual.get(pno, []):
            target = fold(title)
            matched_idx = None
            for line in lines:
                if fold(line["text"]) == target and line["size"] > body_size:
                    matched_idx = line["_idx"]
                    break
            if matched_idx is not None:
                consumed.add(matched_idx)
                heading_slots.setdefault(matched_idx, []).append((level, normalize_text(title)))
            else:
                heading_slots.setdefault(0, []).append((level, normalize_text(title)))

        entries = by_page.get(pno, [])
        matched_level1: list[tuple[int, int, str]] = []
        unresolved: list[tuple[int, int, str, int]] = []

        cursor = 0
        for idx, level, title, _pg in entries:
            target = fold(title)
            found = None
            # Exact match (allowing section numbering prefixes) within 4-line windows.
            for start in range(cursor, len(lines)):
                if start in consumed:
                    continue
                acc = ""
                for end in range(start, min(len(lines), start + 4)):
                    if end in consumed:
                        break
                    if end > start and lines[end]["bbox"][1] - lines[end - 1]["bbox"][3] > 18:
                        break
                    acc = join_lines(acc, lines[end]["text"])
                    if target in heading_match_candidates(fold(acc)):
                        found = (start, end)
                        break
                if found:
                    break

            # Fuzzy match against large-font heading blocks on the same page.
            if not found:
                best = None
                for start in range(0, len(lines)):
                    if start in consumed:
                        continue
                    acc = ""
                    for end in range(start, min(len(lines), start + 4)):
                        if end in consumed:
                            break
                        if end > start and lines[end]["bbox"][1] - lines[end - 1]["bbox"][3] > 18:
                            break
                        if min(lines[start]["size"], lines[end]["size"]) < body_size * 1.12:
                            break
                        acc = join_lines(acc, lines[end]["text"])
                        score = fuzzy_cover(title, acc)
                        if score >= 0.85:
                            if best is None or score > best[0]:
                                best = (score, start, end)
                if best is not None:
                    found = (best[1], best[2])

            if found:
                start, end = found
                raw_join = ""
                for k in range(start, end + 1):
                    raw_join = join_lines(raw_join, lines[k]["text"])
                numprefix = ""
                if level >= 2:
                    numprefix_raw, _ = split_heading_number(raw_join)
                    if numprefix_raw:
                        numprefix = numprefix_raw + " "
                heading_slots.setdefault(start, []).append(
                    (level, numprefix + normalize_text(title))
                )
                for k in range(start, end + 1):
                    consumed.add(k)
                cursor = end + 1
                if level == 1:
                    matched_level1.append((start, level, title))
            else:
                unresolved.append((idx, level, title, cursor))

        # Chapter / appendix markers ("Chapter 3", "1. CAPÍTULO", "A. ANEXO").
        marker_re = re.compile(
            r"^(?:(Chapter|Appendix)\s+([0-9]+|[A-Z])|(\d+)\.\s*CAP[IÍ]TULO|([A-Z])\.\s*ANEXO)$"
        )
        marker_info = None
        marker_line_idx = None
        for line in lines:
            i = line["_idx"]
            if i in consumed or line["bbox"][1] >= 380:
                continue
            m = marker_re.match(line["text"].strip())
            if m:
                marker_info = m
                marker_line_idx = i
                break
        unmatched_level1 = [(lvl, ttl, cur) for _, lvl, ttl, cur in unresolved if lvl == 1]
        if marker_info is not None:
            m = marker_info
            if m.group(1):
                label = f"{m.group(1).capitalize()} {m.group(2)}"
            elif m.group(3):
                label = f"Capítulo {m.group(3)}"
            else:
                label = f"Anexo {m.group(4)}"
            consumed.add(marker_line_idx)

            # Page title lines right below the marker.
            title_line_idxs: list[int] = []
            started = False
            for line in lines:
                i = line["_idx"]
                if i <= marker_line_idx or i in consumed:
                    continue
                if line["size"] >= max(body_size * 1.35, 14.0):
                    started = True
                    title_line_idxs.append(i)
                elif started:
                    break
            for i in title_line_idxs:
                consumed.add(i)

            if matched_level1:
                h_idx = matched_level1[0][0]
                slot = heading_slots.get(h_idx, [])
                if slot:
                    lvl, htxt = slot[0]
                    slot[0] = (lvl, f"{label} — {htxt}")
            elif unmatched_level1:
                lvl, ttl, cur = unmatched_level1[0]
                # Remove this entry from the unresolved list; it is now resolved.
                unresolved = [
                    item for item in unresolved if not (item[1] == 1 and item[2] == ttl)
                ]
                # Drop any already-queued fallback slot for it.
                for pos in list(heading_slots):
                    heading_slots[pos] = [
                        s for s in heading_slots[pos] if fold(s[1]) != fold(ttl)
                    ]
                    if not heading_slots[pos]:
                        del heading_slots[pos]
                # Heading is emitted where the marker line was.
                heading_slots.setdefault(marker_line_idx, []).append(
                    (1, f"{label} — {normalize_text(ttl)}")
                )

        # Resolve remaining entries: rename a preceding auto-detected heading if it matches.
        for idx, level, title, cur in unresolved:
            resolved = False
            if cur == 0:
                for rec in reversed(recent_headings):
                    if rec["page"] not in (pno - 1, pno):
                        continue
                    if rec["level"] != level:
                        continue
                    if fuzzy_cover(title, rec["text"]) >= 0.85:
                        prefix, _ = split_heading_number(rec["text"])
                        new_text = (prefix + " " if prefix else "") + normalize_text(title)
                        sections[rec["index"]] = ("heading", level, new_text)
                        rec["text"] = new_text
                        resolved = True
                        break
            if not resolved:
                unmatched.append((pno, level, title))
                heading_slots.setdefault(cur, []).append((level, normalize_text(title)))

        # Auto-detect large-font heading blocks not covered by the outline.
        for block in raw_blocks:
            blines = [l for l in block["lines"] if l["_idx"] not in consumed]
            if not blines or len(blines) > 5:
                continue
            if any(l["_idx"] in heading_slots for l in blines):
                continue
            if min(l["size"] for l in blines) < body_size * 1.15:
                continue
            joined = ""
            for l in blines:
                joined = join_lines(joined, l["text"])
            if len(joined) > 240 or re.match(r"^(?:Figure|Figura|Table|Tabla)\s", joined):
                continue
            max_size = max(l["size"] for l in blines)
            if max_size >= 17.0:
                lvl = 1
            elif max_size >= 13.5:
                lvl = 2
            else:
                lvl = 3
            first_idx = min(l["_idx"] for l in blines)
            heading_slots.setdefault(first_idx, []).append((lvl, normalize_text(joined)))
            for l in blines:
                consumed.add(l["_idx"])

        # Emit page content in reading order, inserting headings at their slots.
        page_can_merge = True
        page_para_indices: list[int] = []
        if pno == toc_insert_page:
            sections.append(("toc",))
            page_can_merge = False
            pending_hyphen_idx = None

        def emit_paragraph(text: str) -> None:
            nonlocal last_para_idx, last_para_page, page_can_merge, pending_hyphen_idx
            if (
                pending_hyphen_idx is not None
                and text[:1].islower()
                and not re.match(r"^(?:Figure|Figura|Table|Tabla)\b", text)
            ):
                prev_pending = sections[pending_hyphen_idx][1]
                pending_old = pending_hyphen_idx
                pending_hyphen_idx = None
                if (
                    prev_pending.endswith("-")
                    and len(prev_pending) > 1
                    and prev_pending[-2].isalpha()
                ):
                    sections[pending_old] = (
                        "para",
                        fix_compounds(normalize_text(prev_pending[:-1] + text)),
                    )
                    page_can_merge = False
                    return
            if (
                page_can_merge
                and last_para_idx is not None
                and last_para_idx == len(sections) - 1
                and last_para_page == pno - 1
            ):
                prev = sections[last_para_idx][1]
                if (
                    prev.endswith("-")
                    and len(prev) > 1
                    and prev[-2].isalpha()
                    and text[:1].islower()
                ):
                    sections[last_para_idx] = (
                        "para",
                        fix_compounds(normalize_text(prev[:-1] + text)),
                    )
                    page_para_indices.append(last_para_idx)
                    last_para_page = pno
                    page_can_merge = False
                    return
                if prev and (prev[-1].isalpha() or prev[-1] in ",;") and text[:1].islower():
                    sections[last_para_idx] = ("para", normalize_text(prev + " " + text))
                    page_para_indices.append(last_para_idx)
                    last_para_page = pno
                    page_can_merge = False
                    return
            sections.append(("para", text))
            last_para_idx = len(sections) - 1
            page_para_indices.append(last_para_idx)
            last_para_page = pno
            page_can_merge = False

        for block in raw_blocks:
            buf: list[dict] = []
            for line in block["lines"]:
                i = line["_idx"]
                if i in heading_slots:
                    if buf:
                        for para in paragraphs_from_block({"lines": buf}):
                            emit_paragraph(para)
                        buf = []
                    for lvl, htxt in heading_slots.pop(i):
                        add_heading(pno, lvl, htxt)
                        page_can_merge = False
                        pending_hyphen_idx = None
                if i in consumed:
                    continue
                buf.append(line)
            if buf:
                for para in paragraphs_from_block({"lines": buf}):
                    emit_paragraph(para)
        for i in sorted(heading_slots):
            for lvl, htxt in heading_slots[i]:
                add_heading(pno, lvl, htxt)
                page_can_merge = False
                pending_hyphen_idx = None

        # A paragraph ending in a hyphen at the bottom of the page may continue on
        # the next page after a figure/table caption or a footnote.
        pending_hyphen_idx = None
        for idx in reversed(page_para_indices):
            para_text = sections[idx][1]
            if para_text.endswith("-") and len(para_text) > 1 and para_text[-2].isalpha():
                tail = [sections[j][1] for j in page_para_indices if j > idx]
                if all(
                    re.match(
                        r"^(?:\d+[A-Za-zÁÉÍÓÚáéíóú]|Figure\b|Figura\b|Table\b|Tabla\b|https?://)",
                        t,
                    )
                    for t in tail
                ):
                    pending_hyphen_idx = idx
                break

    return {
        "doc": doc,
        "toc": toc,
        "sections": sections,
        "unmatched": unmatched,
    }


def build_thesis_markdown(key: str) -> dict:
    config = THESES[key]
    result = extract_thesis(config)
    doc = result["doc"]
    toc_md = render_toc_markdown(result["toc"])

    parts = [
        yaml_frontmatter(
            title=config["title"],
            author=config["author"],
            document_type=config["document_type"],
            language=config["language"],
            pages=len(doc),
            source_pdf=config["pdf"],
        ).rstrip("\n"),
        "",
        f"# {config['title']}",
        "",
    ]
    toc_title = "Índice" if key != "phd" else "Table of Contents"
    for section in result["sections"]:
        if section[0] == "heading":
            lvl, htxt = section[1], section[2]
            parts.append("#" * (lvl + 1) + " " + htxt)
        elif section[0] == "para":
            para = section[1]
            if para.startswith("#"):
                para = "\\" + para
            parts.append(para)
        elif section[0] == "toc":
            parts.append(f"## {toc_title}")
            parts.append(toc_md)
        parts.append("")

    markdown = "\n".join(parts).strip() + "\n"
    write_utf8(DOCS_DIR / config["md"], markdown)
    return {
        "key": key,
        "config": config,
        "doc": doc,
        "toc": result["toc"],
        "sections": result["sections"],
        "unmatched": result["unmatched"],
        "markdown": markdown,
    }


# ---------------------------------------------------------------------------
# Executive summaries
# ---------------------------------------------------------------------------


def extract_page_paragraphs(doc: fitz.Document, pno: int, config: dict) -> list[str]:
    page = doc[pno - 1]
    blocks = clean_thesis_page(page, config["header_max_y1"], config["footer_min_y0"])
    paragraphs: list[str] = []
    for block in blocks:
        if all(line["size"] > config["body_size"] * 1.15 for line in block["lines"]):
            continue
        paragraphs.extend(paragraphs_from_block(block))
    return paragraphs


def split_keywords(paragraphs: list[str], keyword_prefix: str = "Palabras clave:") -> tuple[str, str]:
    full = "\n\n".join(paragraphs).strip()
    match = re.search(re.escape(keyword_prefix) + r"\s*([^\n]+)", full)
    keywords = ""
    if match:
        keywords = match.group(1).strip()
        full = (full[: match.start()] + full[match.end() :]).strip()
        full = re.sub(r"\n{3,}", "\n\n", full)
    return full, keywords


def doc_url(filename: str) -> str:
    return f"{BASE_URL}/assets/docs/{filename}"


def pdf_url(filename: str) -> str:
    return f"{BASE_URL}/assets/{filename}"


def build_phd_summary(info: dict) -> str:
    config = THESES["phd"]
    doc = info["doc"]
    toc = info["toc"]
    abstract_paras = extract_page_paragraphs(doc, 12, config)
    abstract_en = "\n\n".join(abstract_paras).strip()
    resumen_paras = extract_page_paragraphs(doc, 4, config)
    resumen_opening = resumen_paras[0] if resumen_paras else ""
    toc_md = render_toc_markdown(toc, include_index_entries=True)

    body = f"""# Harnessing customization in Web Annotation: A Software Product Line approach — Executive Summary

**Author:** Haritz Medina Camacho  
**Supervisors:** Prof. Dr. Oscar Díaz García, Dr. Maider Azanza Sesé  
**Institution:** University of the Basque Country (UPV/EHU), Department of Computer Languages and Systems, San Sebastián, Spain  
**Year:** 2022  
**Degree:** Doctor of Philosophy (international mention)

## Links

- **Full text (Markdown):** [phd-thesis.md]({doc_url("phd-thesis.md")})
- **Original PDF:** [PhD_Thesis.pdf]({pdf_url("PhD_Thesis.pdf")})
- **Dissertation slides (Markdown):** [phd-dissertation-slides.md]({doc_url("phd-dissertation-slides.md")})
- **Dissertation slides PDF:** [PhD_Dissertation_ppt.pdf]({pdf_url("PhD_Dissertation_ppt.pdf")})

## Abstract (English, extracted from the thesis)

{abstract_en}

## Resumen (Spanish, opening of the extended abstract)

{resumen_opening}

> The full Spanish *Resumen* (PDF pp. 4–10) is preserved in [phd-thesis.md]({doc_url("phd-thesis.md")}).

## Topics & Keywords

- Web Annotation (W3C Web Annotation Data Model, Vocabulary and Protocol)
- Software Product Line Engineering (SPLE) and systematic software reuse
- Action Design Research (ADR) / Design Science Research (DSR)
- Systematic Literature Review (SLR) data extraction — Highlight&Go
- Assignment marking and e-feedback in higher education — Mark&Go
- Academic peer review — Review&Go
- WACline (Web Annotation Client-line), the resulting Software Product Line

## Key Contributions

- **WACline (Web Annotation Client-line).** A Software Product Line for creating customized web annotation browser extensions in the review domain. At release v0.3 (mid-2021) WACline accounted for 16,179 SLOC (9,700 in the core and 6,479 in variability). It supported the three thesis products (Highlight&Go, Mark&Go and Review&Go) and third-party tools (Concept&Go, Docal and Fival). Reuse rates reported in Chapter 7: 57.62% of LOCs reused by three products, 11.11% by two, 27.39% by one, and 3.88% planned for new products.
- **Highlight&Go (Chapter 3).** Web annotation tool for data extraction in Systematic Literature Reviews (SLRs), combining a browser extension with a Google Sheets script. It supports data portability through W3C Web Annotations and addresses efficiency and effectiveness (codebook-based color-coded highlighting, transparent persistence to Google Sheets, in-context navigation and metadata capture). Evaluated qualitatively (diary studies and a confirmatory focus group) and quantitatively (comparison with Garousi's standalone spreadsheets).
- **Mark&Go (Chapter 4).** Assignment marking tool integrated with Moodle to provide timely, specific, contextualized and personal feedback at scale in higher education, evaluated with lecturers in real courses.
- **Review&Go (Chapter 5).** Peer-review annotation tool with a color-coded highlighter, canvas view and automatic report drafting based on review frameworks (including ACM Empirical Standards in the second BIE cycle), with a preliminary evaluation with researchers.
- **Design knowledge accumulation through SPLs (Chapter 6).** Extends Action Design Research with a "fitness cycle" to systematically reuse software and design knowledge across projects, evolving Highlight&Go into Mark&Go and Review&Go and refactoring them into WACline.
- **Main research question (Chapter 8).** "How to design a platform to systematically reuse features (ARTIFACT) that satisfies heterogeneity and extensibility (REQUIREMENT) so that developers reduce the development and maintenance cost (STAKEHOLDER GOAL) in the creation of web annotation extensions for reviewing? (CONTEXT)"
- **Dissemination.** WACline was published in *SoftwareX* 18 (2022), article 101090, DOI: 10.1016/j.softx.2022.101090; open-source code at https://github.com/onekin/wacline. Related publications include EASE'19, DESRIST'19, HICSS'21, PEERE'20, JISBD'18, IAnnotate'18 and IAnnotate'19.

## Table of Contents (from PDF outline)

Page numbers are PDF page numbers as stored in the embedded outline (`doc.get_toc()`).

{toc_md}
"""
    return (
        yaml_frontmatter(
            title=config["title"],
            author=config["author"],
            document_type="summary",
            language=config["language"],
            pages=len(doc),
            source_pdf=config["pdf"],
        )
        + "\n"
        + body.strip()
        + "\n"
    )


def build_master_summary(info: dict) -> str:
    config = THESES["master"]
    doc = info["doc"]
    toc = info["toc"]
    paragraphs = extract_page_paragraphs(doc, 3, config)
    abstract_es, keywords = split_keywords(paragraphs)
    toc_md = render_toc_markdown(toc, include_index_entries=True)

    body = f"""# SheetChat — Generación de chatbots a partir de hojas de cálculo — Resumen ejecutivo

**Autor:** Haritz Medina  
**Director:** Óscar Díaz  
**Titulación:** Máster en Sistemas Informáticos Avanzados (Sistemas distribuidos y web)  
**Año:** 2016

## Enlaces

- **Texto completo (Markdown):** [master-thesis.md]({doc_url("master-thesis.md")})
- **PDF original:** [MasterThesis.pdf]({pdf_url("MasterThesis.pdf")})
- **Diapositivas (Markdown):** [master-slides.md]({doc_url("master-slides.md")})
- **Diapositivas PDF:** [MasterPPT.pdf]({pdf_url("MasterPPT.pdf")})
- **Código:** https://github.com/haritzmedina/SheetBot

## Resumen (español, extraído de la tesis)

{abstract_es}

**Palabras clave (extraídas del PDF):** {keywords}

## Contexto en inglés

Spreadsheets are widely used tools (over 750 million users worldwide), but consulting them on mobile devices is difficult. Recent studies indicate that around 80% of spreadsheet users do not have a computer at hand when they need to query spreadsheet data. This master's thesis defines a DSL and an application called SheetChat that lets users define and generate their own chatbots to query spreadsheet data in a mobile setting. Three use cases in three different contexts evaluate the tool.

## Aportaciones principales

- **DSL específico de dominio y aplicación SheetChat:** permite definir hojas de cálculo, *intents*, entidades, respuestas y humanización para generar chatbots que consultan datos de hojas de cálculo desde el móvil.
- **Análisis y diseño:** requisitos, modelo de características (Sheet y Chat), metamodelo y sintaxis concreta del DSL.
- **Implementación:** Botkit sobre Slack, JavaScript (ECMAScript 2015 / Node.js) y el motor SQL AlaSQL para traducir las consultas del DSL a SQL.
- **Tres casos de estudio:** notas de asignaturas impartidas por un profesor, calendario de sesiones de un congreso científico y búsqueda de restaurantes de Tripadvisor.
- **Trabajo futuro y conclusiones:** mejoras en el diseño del DSL, usabilidad de los chatbots generados, ecosistema de plataformas y actualización de hojas de cálculo.

## Índice (extraído de la TOC del PDF)

Los números de página son páginas del PDF tal y como figuran en el índice embebido (`doc.get_toc()`).

{toc_md}
"""
    return (
        yaml_frontmatter(
            title=config["title"],
            author=config["author"],
            document_type="summary",
            language=config["language"],
            pages=len(doc),
            source_pdf=config["pdf"],
        )
        + "\n"
        + body.strip()
        + "\n"
    )


def build_bachelor_summary(info: dict) -> str:
    config = THESES["bachelor"]
    doc = info["doc"]
    toc = info["toc"]
    paragraphs = extract_page_paragraphs(doc, 3, config)
    abstract_es, keywords = split_keywords(paragraphs)
    toc_md = render_toc_markdown(toc, include_index_entries=True)

    body = f"""# Editor específico para extensiones de aumentación web — Resumen ejecutivo

**Autor:** Haritz Medina Camacho  
**Titulación:** Grado en Ingeniería Informática — Ingeniería del Software  
**Centro:** Facultad de Informática, Universidad del País Vasco (UPV/EHU)  
**Fecha:** Junio de 2014

## Enlaces

- **Texto completo (Markdown):** [bachelor-thesis.md]({doc_url("bachelor-thesis.md")})
- **PDF original:** [BachelorThesis.pdf]({pdf_url("BachelorThesis.pdf")})
- **Diapositivas (Markdown):** [bachelor-slides.md]({doc_url("bachelor-slides.md")})
- **Diapositivas PDF:** [BachelorPPT.pdf]({pdf_url("BachelorPPT.pdf")})

## Resumen (español, extraído de la tesis)

{abstract_es}

**Palabras clave (extraídas del PDF):** {keywords}

## Contexto en inglés

Web users differ in their needs, goals, habits and knowledge, which often leads to poor navigation and reduced productivity. Adapting websites to each user is costly for developers, which motivates end-user Web Augmentation (WA). This final degree project develops a graphical editor for end-user web augmentation, covering three areas: (1) a study of editors used in the market, (2) an interaction model for augmentations with animations (state-transition diagrams and blinks patterns), and (3) automatic generation of a Web Augmentation / Chrome extension from a model produced by WebMakeUp, an end-user WA editor.

## Aportaciones principales

- **Estudio de editores de retoque** (audio, vídeo, imágenes y web) para extraer patrones de interacción aplicables a la aumentación web.
- **Modelo de interacciones de aumentación:** diagramas de transición de estados (con GoJS) y modelo de *blinks* con patrones (OR, AND, Choice, Gradual, Domino y Self-Erasable) para animaciones de widgets.
- **Transformación de modelos a extensiones de Google Chrome:** Platform Independent Model (PIM) y Platform Specific Model (PSM), descripción de la transformación, generación del manifest y de la extensión, ejemplos y validación.
- **Gestión del proyecto:** planificación inicial (EDT, GANTT e hitos), metodología de trabajo, calidad, riesgos, seguimiento y control, y resultados.
- **Conclusiones:** conclusiones generales, líneas de trabajo futuras y lecciones aprendidas.

## Índice (extraído de la TOC del PDF)

Los números de página son páginas del PDF tal y como figuran en el índice embebido (`doc.get_toc()`).

{toc_md}
"""
    return (
        yaml_frontmatter(
            title=config["title"],
            author=config["author"],
            document_type="summary",
            language=config["language"],
            pages=len(doc),
            source_pdf=config["pdf"],
        )
        + "\n"
        + body.strip()
        + "\n"
    )


# ---------------------------------------------------------------------------
# BibTeX
# ---------------------------------------------------------------------------

BIBTEX_CONTENT = r"""% Publications, presentations and theses by Haritz Medina
% Canonical page: https://haritzmedina.com/research/
% Entry IDs mirror the contributions defined in src/data/contributions.ts

% contributions.ts id: phd-thesis
@phdthesis{medina2022phd,
  author       = {Medina Camacho, Haritz},
  title        = {Harnessing Customization in Web Annotation: A Software Product Line Approach},
  school       = {University of the Basque Country (UPV/EHU)},
  address      = {San Sebastián, Spain},
  year         = {2022},
  type         = {Doctoral dissertation},
  note         = {Supervisors: Oscar Díaz García and Maider Azanza Sesé},
  url          = {https://haritzmedina.com/assets/PhD_Thesis.pdf}
}

% contributions.ts id: softwarex-wacline
@article{medina2022wacline,
  author       = {Medina, Haritz and Díaz, Oscar and Garmendia, Xabier},
  title        = {{WACline}: A Software Product Line to Harness Heterogeneity in Web Annotation},
  journal      = {SoftwareX},
  volume       = {18},
  pages        = {101090},
  year         = {2022},
  doi          = {10.1016/j.softx.2022.101090},
  url          = {https://doi.org/10.1016/j.softx.2022.101090}
}

% contributions.ts id: hicss-21
@inproceedings{diaz2021promoting,
  author       = {Díaz, Oscar and Medina, Haritz and Contell, Jeremías P.},
  title        = {Promoting Design Knowledge Accumulation Through Systematic Reuse: The Case for Product Line Engineering},
  booktitle    = {Proceedings of the 54th Hawaii International Conference on System Sciences (HICSS 2021)},
  year         = {2021},
  publisher    = {ScholarSpace},
  url          = {https://aisel.aisnet.org/hicss-54/os/design_science_research/6/}
}

% contributions.ts id: peere-20
@inproceedings{diaz2020software,
  author       = {Díaz, Oscar and Contell, Jeremías P. and Medina, Haritz},
  title        = {Software Scaffolds for Quality Feedback in Peer Review},
  booktitle    = {Proceedings of the International Conference on Peer Review (PEERE 2020)},
  year         = {2020},
  pages        = {1--4},
  url          = {https://underline.io/events/25/sessions/411/lecture/2867-software-scaffolds-for-quality-feedback-in-peer-review}
}

% contributions.ts id: ease-19
@inproceedings{diaz2019coding,
  author       = {Díaz, Oscar and Medina, Haritz and Anfurrutia, Felipe I.},
  title        = {Coding-Data Portability in Systematic Literature Reviews: A {W3C}'s Open Annotation Approach},
  booktitle    = {Proceedings of the Evaluation and Assessment on Software Engineering (EASE 2019)},
  publisher    = {Association for Computing Machinery},
  address      = {New York, NY, USA},
  year         = {2019},
  doi          = {10.1145/3319008.3319025},
  url          = {https://doi.org/10.1145/3319008.3319025}
}

% contributions.ts id: desrist-19
@inproceedings{diaz2019performant,
  author       = {Díaz, Oscar and Contell, Jeremías P. and Medina, Haritz},
  title        = {Performant Peer Review for Design Science Manuscripts: A Pilot Study on Dedicated Highlighters},
  booktitle    = {Extending the Boundaries of Design Science Theory and Practice -- 14th International Conference on Design Science Research in Information Systems and Technology (DESRIST 2019)},
  publisher    = {Springer, Cham},
  address      = {Worcester, MA, USA},
  year         = {2019},
  doi          = {10.1007/978-3-030-19504-5_5},
  url          = {https://doi.org/10.1007/978-3-030-19504-5_5}
}

% contributions.ts id: iannotate-19
@inproceedings{medina2019iannotate,
  author       = {Medina, Haritz and Díaz, Oscar},
  title        = {Web Annotations for Assignment Marking: Challenges and Opportunities},
  booktitle    = {IAnnotate 2019 -- 7th Annual Conference for Interoperable Annotation Technologies and Practices},
  year         = {2019},
  note         = {Presentation},
  url          = {http://iannotate.org/2019/}
}

% contributions.ts id: jisbd-18
@inproceedings{medina2018highlightgo,
  author       = {Medina, Haritz and Díaz, Oscar and Anfurrutia, Felipe I.},
  title        = {Highlight\&Go: una extensión para automatizar la extracción de datos en revisiones sistemáticas de la literatura utilizando Google Sheets},
  booktitle    = {Actas de las 23. Jornadas de Ingeniería del Software y Bases de Datos (JISBD 2018)},
  year         = {2018},
  url          = {https://biblioteca.sistedes.es/articulo/highlightgo-una-extension-para-automatizar-la-extraccion-de-datos-en-revisiones-sistematicas-de-la-literatura-utilizando-google-sheets/}
}

% contributions.ts id: iannotate-18
@inproceedings{medina2018coldstar,
  author       = {Medina, Haritz and Díaz, Oscar and Contell, Jeremías P.},
  title        = {The Cold-star Challenge: Introducing Annotation at the University of the Basque Country},
  booktitle    = {IAnnotate 2018 -- 6th Annual Conference for Interoperable Annotation Technologies and Practices},
  year         = {2018},
  note         = {Presentation; slides available at https://rebrand.ly/ianno18ehu},
  url          = {http://iannotate.org/2018/}
}

% contributions.ts id: master-thesis
@mastersthesis{medina2016sheetchat,
  author       = {Medina, Haritz},
  title        = {{SheetChat}: Generación de chatbots a partir de hojas de cálculo},
  school       = {University of the Basque Country (UPV/EHU)},
  year         = {2016},
  type         = {Master's thesis},
  note         = {Master's degree in Advanced Computer Systems; supervisor: Óscar Díaz},
  url          = {https://haritzmedina.com/assets/MasterThesis.pdf}
}

% contributions.ts id: bachelor-thesis
@misc{medinacamacho2014editor,
  author       = {Medina Camacho, Haritz},
  title        = {Editor específico para extensiones de aumentación web},
  howpublished = {Bachelor's thesis, Faculty of Computer Science, University of the Basque Country (UPV/EHU)},
  year         = {2014},
  note         = {Final Degree Project in Computer Science, Software Engineering; June 2014},
  url          = {https://haritzmedina.com/assets/BachelorThesis.pdf}
}
"""


def build_summaries(infos: dict[str, dict]) -> None:
    summary_content = {
        "phd": build_phd_summary(infos["phd"]),
        "master": build_master_summary(infos["master"]),
        "bachelor": build_bachelor_summary(infos["bachelor"]),
    }
    for key, content in summary_content.items():
        write_utf8(DOCS_DIR / THESES[key]["summary"], content)


def write_bibtex() -> Path:
    path = RESEARCH_DIR / "publications.bib"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(BIBTEX_CONTENT.rstrip() + "\n", encoding="utf-8", newline="\n")
    return path


def verify_outputs() -> list[tuple[str, int, int]]:
    """Validate generated files: UTF-8, non-empty and smaller than source PDFs."""
    expected = [
        (DOCS_DIR / "phd-thesis-summary.md", ASSETS_DIR / "PhD_Thesis.pdf"),
        (DOCS_DIR / "phd-thesis.md", ASSETS_DIR / "PhD_Thesis.pdf"),
        (DOCS_DIR / "phd-dissertation-slides.md", ASSETS_DIR / "PhD_Dissertation_ppt.pdf"),
        (DOCS_DIR / "master-thesis-summary.md", ASSETS_DIR / "MasterThesis.pdf"),
        (DOCS_DIR / "master-thesis.md", ASSETS_DIR / "MasterThesis.pdf"),
        (DOCS_DIR / "master-slides.md", ASSETS_DIR / "MasterPPT.pdf"),
        (DOCS_DIR / "bachelor-thesis-summary.md", ASSETS_DIR / "BachelorThesis.pdf"),
        (DOCS_DIR / "bachelor-thesis.md", ASSETS_DIR / "BachelorThesis.pdf"),
        (DOCS_DIR / "bachelor-slides.md", ASSETS_DIR / "BachelorPPT.pdf"),
        (RESEARCH_DIR / "publications.bib", None),
    ]
    report: list[tuple[str, int, int]] = []
    for path, pdf_path in expected:
        if not path.exists():
            raise RuntimeError(f"Missing generated file: {path}")
        raw = path.read_bytes()
        if not raw:
            raise RuntimeError(f"Empty generated file: {path}")
        raw.decode("utf-8")
        pdf_size = pdf_path.stat().st_size if pdf_path else 0
        if pdf_path and len(raw) >= pdf_size:
            raise RuntimeError(f"Generated file is not smaller than PDF: {path}")
        report.append((str(path.relative_to(ROOT)), len(raw), pdf_size))
    phd_md_size = (DOCS_DIR / "phd-thesis.md").stat().st_size
    if phd_md_size >= 1024 * 1024:
        raise RuntimeError("phd-thesis.md exceeds the 1 MB target")
    return report


def main() -> int:
    DOCS_DIR.mkdir(parents=True, exist_ok=True)
    RESEARCH_DIR.mkdir(parents=True, exist_ok=True)
    infos: dict[str, dict] = {}
    for key in THESES:
        info = build_thesis_markdown(key)
        infos[key] = info
        print(
            f"{key}: pages={len(info['doc'])} toc={len(info['toc'])} "
            f"unmatched={len(info['unmatched'])} chars={len(info['markdown'])}"
        )
        for item in info["unmatched"]:
            print("   unmatched:", item)
    build_summaries(infos)
    for key, config in SLIDES.items():
        info = build_slides_markdown(key, config)
        short = [s for s in info["stats"] if s[1] < config["low_text_threshold"]]
        print(
            f"slides-{key}: pages={len(info['doc'])} chars={len(info['markdown'])} "
            f"short_slides={len(short)}"
        )
    write_bibtex()
    print("\nGenerated files:")
    for rel_path, size, pdf_size in verify_outputs():
        msg = f"  {rel_path}: {size / 1024:.1f} KB"
        if pdf_size:
            msg += f" (source PDF: {pdf_size / 1024 / 1024:.2f} MB)"
        print(msg)
    print("\nOK: all files are valid UTF-8, non-empty and smaller than their PDF sources.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

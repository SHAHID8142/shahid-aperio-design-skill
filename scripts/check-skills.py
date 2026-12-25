#!/usr/bin/env python3
"""Strict zero-dependency validator for every skill in skills/.

Categories: [SCHEMA] folder/frontmatter/sections, [SYNC] router/AGENTS/
README/SOURCES registration, [REFS] markdown links + backticked skill
cross-references, [TRIGGERS] duplicate/overlapping descriptions and
Use-when text, [HYGIENE] context-bloat and repo conventions.

ERROR -> exit 1. WARN -> exit 0 unless --strict.
Flags: --strict, --json, --quiet. Stdlib only.
"""

import argparse
from collections import Counter, defaultdict
import difflib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
REQUIRED_SECTIONS = ["## When to use", "## Rules", "## Checklist", "## Verify", "## Source"]
# Web-platform tokens that look like kebab-case skill slugs but are not.
IGNORE_TOKENS = {
    "aria-live", "aria-label", "aria-busy", "aria-invalid", "aria-hidden",
    "aria-modal", "aria-selected", "aria-expanded", "aria-describedby",
    "aria-activedescendant", "aria-disabled", "aria-current", "aria-controls",
    "aria-sort", "aria-valuenow", "aspect-ratio", "object-fit",
    "prefers-reduced-motion", "scrollbar-gutter", "overflow-x", "overflow-y",
    "ease-out", "ease-in", "ease-in-out", "fetchpriority", "grid-template",
    "minmax", "auto-fit", "auto-fill", "tab-index", "z-index", "line-height",
    "font-weight", "font-size", "border-radius", "box-shadow", "max-width",
    "min-height", "safe-area", "bottom-sheet", "full-screen", "read-only",
    "multi-step", "single-column", "two-column", "load-more", "zero-match",
    "clear-all", "do-and-dont", "skill-md",
}
STOP = set("""the a an and or of to in on for with without when use using used
ui design screen screens component components build building review reviewing
this that from into per via only not no yes if it its is are be as at by
user users page pages app web one two""".split())

findings = []  # (level, category, location, message)


def err(cat, loc, msg):
    findings.append(("ERROR", cat, loc, msg))


def warn(cat, loc, msg):
    findings.append(("WARN", cat, loc, msg))


def frontmatter(text):
    if not text.startswith("---\n"):
        return {}
    end = text.find("\n---", 4)
    if end == -1:
        return {}
    fields = {}
    for line in text[4:end].splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            fields[key.strip()] = value.strip()
    return fields


def strip_fences(text):
    return re.sub(r"```.*?```", "", text, flags=re.S)


def line_of(text, needle):
    for i, line in enumerate(text.splitlines(), 1):
        if needle in line:
            return i
    return 1


def keywords(text):
    words = re.findall(r"[a-z][a-z0-9]+", text.lower())
    return {w for w in words if w not in STOP and len(w) > 2}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--strict", action="store_true", help="treat WARN as failure")
    ap.add_argument("--json", action="store_true", help="machine-readable summary")
    ap.add_argument("--quiet", action="store_true", help="only errors/warnings")
    ap.add_argument("--overlap", type=float, default=0.45,
                    help="Jaccard threshold for trigger-overlap WARN (default 0.45)")
    args = ap.parse_args()

    folders = sorted(p for p in SKILLS.iterdir() if p.is_dir()) if SKILLS.exists() else []
    names = {p.name for p in folders}
    sub = names - {"sads"}
    if not folders:
        err("SCHEMA", "skills/", "no skills found under skills/")
    docs = {}
    for label in ("SOURCES.md", "README.md", "AGENTS.md"):
        path = ROOT / label
        docs[label] = path.read_text(encoding="utf-8") if path.exists() else ""
        if not path.exists():
            err("SYNC", label, "file missing")
    router_path = SKILLS / "sads" / "SKILL.md"
    router = router_path.read_text(encoding="utf-8") if router_path.exists() else ""
    catalog_path = SKILLS / "sads" / "references" / "catalog.md"
    catalog = catalog_path.read_text(encoding="utf-8") if catalog_path.exists() else ""
    if not catalog.strip():
        err("SYNC", "skills/sads/references/catalog.md", "catalog missing or empty")

    # ---- [SCHEMA] + collect per-skill data
    descriptions, use_when, kw_sets = {}, {}, {}
    for folder in folders:
        loc = f"skills/{folder.name}/SKILL.md"
        skill_file = folder / "SKILL.md"
        if not skill_file.exists():
            err("SCHEMA", f"skills/{folder.name}/", "SKILL.md missing")
            continue
        text = skill_file.read_text(encoding="utf-8")
        fields = frontmatter(text)
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", folder.name):
            err("SCHEMA", loc, "folder name is not kebab-case")
        if fields.get("name", "") != folder.name:
            err("SCHEMA", loc, f"frontmatter name {fields.get('name')!r} != folder {folder.name!r}")
        desc = fields.get("description", "")
        if len(desc) < 40:
            err("SCHEMA", loc, "description missing or too short (<40 chars)")
        descriptions[folder.name] = desc
        if len(desc) > 500:
            warn("HYGIENE", loc, f"description {len(desc)} chars (>500, Level 0 token cost)")
        if folder.name != "sads" and len(text) > 16000:
            warn("HYGIENE", loc, f"SKILL.md {len(text)} chars (>16000, Level 2 token cost; move detail to references/)")
        for section in REQUIRED_SECTIONS:
            if section not in text:
                err("SCHEMA", loc, f"missing section {section!r}")
        if not re.search(r"use when", text, re.I):
            err("SCHEMA", loc, "missing 'Use when' trigger")
        if not re.search(r"do not use when", text, re.I):
            err("SCHEMA", loc, "missing 'Do NOT use when' boundary")
        m = re.search(r"\*\*Use when:\*\*(.*?)(?:\*\*Do NOT use when:\*\*|\n## )",
                      text, re.S)
        use_when[folder.name] = re.sub(r"\s+", " ", m.group(1)).strip().lower() if m else ""
        kw_sets[folder.name] = keywords(desc + " " + use_when[folder.name])
        verify = text.split("## Verify", 1)[-1].split("## Source", 1)[0]
        checks = re.findall(r"^\d+\. ", verify, re.M)
        if len(checks) < 3:
            err("SCHEMA", loc, f"Verify needs >=3 numbered checks, has {len(checks)}")
        if folder.name != "sads" and "[Enhancement]" not in text:
            err("SCHEMA", loc, "no [Enhancement]-labelled addition")
        reference = folder / "references" / "do-and-dont.md"
        if folder.name != "sads":
            if not reference.exists() or not reference.read_text(encoding="utf-8").strip():
                err("SCHEMA", f"skills/{folder.name}/references/do-and-dont.md",
                    "reference missing or empty")
            else:
                ref_text = reference.read_text(encoding="utf-8")
                for marker in ("**Do:**", "**Don't:**", "**Why:**", "## Bad vs Good", "```"):
                    if marker not in ref_text:
                        err("SCHEMA", f"skills/{folder.name}/references/do-and-dont.md",
                            f"reference missing {marker}")
            if "references/do-and-dont.md" not in text:
                err("SCHEMA", loc, "SKILL.md does not link its reference")
        if folder.name != "sads" and len(text.splitlines()) > 260:
            warn("HYGIENE", loc, f"{len(text.splitlines())} lines (>260, context bloat risk)")

    # duplicate names/descriptions/use-when
    for label, mapping in (("description", descriptions), ("Use when", use_when)):
        seen = defaultdict(list)
        for name, value in mapping.items():
            if value:
                seen[value].append(name)
        for value, owners in seen.items():
            if len(owners) > 1:
                err("TRIGGERS", ", ".join(sorted(owners)),
                    f"identical {label} text across skills")

    # ---- [SYNC]
    for marker in ("Tier 1", "Tier 2", "Tier 3", "Context budget",
                   "Conflict resolution hierarchy", "max 8"):
        if marker not in router:
            err("SYNC", "skills/sads/SKILL.md", f"router missing {marker!r}")
    # Tier membership + trigger/skip tables live in references/catalog.md
    # (Level 3) so the router stays lean; validate them there.
    if "references/catalog.md" not in router:
        err("SYNC", "skills/sads/SKILL.md", "router does not link references/catalog.md")
    tier_sections = re.split(r"^### Tier \d:.*$", catalog, flags=re.M)[1:]
    if len(tier_sections) != 3:
        err("SYNC", "skills/sads/references/catalog.md",
            f"expected 3 tier tables, found {len(tier_sections)}")
    rows = []
    for section in tier_sections:
        rows += re.findall(r"^\| `([a-z0-9-]+)` \|", section, re.M)
    row_counts = Counter(rows)
    for name in sorted(sub):
        if row_counts.get(name, 0) == 0:
            err("SYNC", "skills/sads/references/catalog.md",
                f"{name} not in catalog tier tables")
        elif row_counts[name] > 1:
            err("SYNC", "skills/sads/references/catalog.md",
                f"{name} listed {row_counts[name]}x in catalog tier tables")
        if f"`{name}`" not in router:
            err("SYNC", "skills/sads/SKILL.md",
                f"{name} not reachable in router pools/bundles/tier lists")
    for name in sorted(set(rows) - names):
        err("SYNC", "skills/sads/references/catalog.md",
            f"catalog lists non-existent skill {name}")
    for label, doc in docs.items():
        linked = set(re.findall(r"skills/([a-z0-9-]+)/SKILL\.md", doc))
        for name in sorted(linked - names):
            err("SYNC", label, f"links non-existent skill {name}")
        for name in sorted(names):
            if label == "AGENTS.md":
                # Convention: backticked slug catalog; path must exist on disk.
                if f"`{name}`" not in doc:
                    err("SYNC", label, f"{name} not in catalog")
            elif name not in linked:
                err("SYNC", label, f"{name} has no skills/{name}/SKILL.md entry")
    if "Oct–Nov 2026" in docs["README.md"] or "Oct-Nov 2026" in docs["README.md"]:
        err("HYGIENE", "README.md", "vague source date 'Oct–Nov 2026' remains")
    if "PENDING.md" not in docs["README.md"]:
        err("HYGIENE", "README.md", "PENDING.md not linked")

    # ---- [REFS]
    for folder in folders:
        for rel in ("SKILL.md", "references/do-and-dont.md", "references/catalog.md"):
            path = folder / rel
            if not path.exists():
                continue
            raw = path.read_text(encoding="utf-8")
            text = strip_fences(raw)
            loc = f"skills/{folder.name}/{rel}"
            for target in re.findall(r"\]\(([^)\s]+)\)", text):
                if re.match(r"(https?://|mailto:|#)", target):
                    continue
                dest = (path.parent / target.split("#")[0]).resolve()
                if not dest.exists():
                    err("REFS", f"{loc}:{line_of(raw, target)}",
                        f"broken relative link {target!r}")
            for ref in set(re.findall(
                    r"(?i)(?:see|use|cross-ref|follow|per|in)\s+`([a-z]+(?:-[a-z]+)+)`", text)):
                if ref in names or ref in IGNORE_TOKENS:
                    continue
                close = difflib.get_close_matches(ref, sorted(names), n=1, cutoff=0.6)
                hint = f" (did you mean `{close[0]}`?)" if close else ""
                err("REFS", f"{loc}:{line_of(raw, ref)}",
                    f"cross-reference `{ref}` does not resolve{hint}")

    # ---- [TRIGGERS] overlap
    ordered = sorted(kw_sets)
    for i, a in enumerate(ordered):
        for b in ordered[i + 1:]:
            union = kw_sets[a] | kw_sets[b]
            if not union:
                continue
            j = len(kw_sets[a] & kw_sets[b]) / len(union)
            if j >= args.overlap:
                warn("TRIGGERS", f"{a} / {b}",
                     f"trigger keyword overlap Jaccard {j:.2f} (>= {args.overlap}); "
                     "tighten Do NOT use when boundaries")

    errors = [f for f in findings if f[0] == "ERROR"]
    warns = [f for f in findings if f[0] == "WARN"]
    if args.json:
        print(json.dumps({
            "skills": len(folders), "errors": len(errors), "warnings": len(warns),
            "findings": [{"level": l, "category": c, "location": loc, "message": m}
                         for l, c, loc, m in findings]}, indent=2))
    else:
        for cat in ("SCHEMA", "SYNC", "REFS", "TRIGGERS", "HYGIENE"):
            group = [f for f in findings if f[1] == cat]
            if group:
                print(f"[{cat}]")
                for level, _, loc, msg in group:
                    print(f"  {level} {loc}: {msg}")
        if not args.quiet and not errors:
            print(f"PASS: {len(folders)} skill(s) valid")
            for folder in folders:
                print(f"- {folder.name}")
        print(f"Checked {len(folders)} skills: {len(errors)} errors, {len(warns)} warnings.")
    return 1 if errors or (args.strict and warns) else 0


if __name__ == "__main__":
    sys.exit(main())

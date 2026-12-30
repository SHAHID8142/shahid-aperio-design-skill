#!/usr/bin/env python3
"""Strict zero-dependency validator for skills/ (8 installable) + src/skills/ (131 sources).

Categories: [SCHEMA] folder/frontmatter/sections, [SYNC] router/AGENTS/
README/SOURCES registration, [REFS] markdown links + backticked skill
cross-references, [TRIGGERS] duplicate/overlapping descriptions and
Use-when text, [HYGIENE] context-bloat and repo conventions,
[SECURITY] secret patterns in public registry files.

ERROR -> exit 1. WARN -> exit 0 unless --strict.
Flags: --strict, --json, --quiet. Stdlib only.
"""

import argparse
from collections import Counter, defaultdict
import hashlib
import difflib
import importlib.util
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"  # installable only: router + 7 packs
SRC = ROOT / "src" / "skills"  # canonical sub-skill sources, never installed directly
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

    installable = sorted(p for p in SKILLS.iterdir() if p.is_dir()) if SKILLS.exists() else []
    sources = sorted(p for p in SRC.iterdir() if p.is_dir()) if SRC.exists() else []
    folders = installable + sources
    names = {p.name for p in folders}
    # Packaging footgun guard: skills/ must hold ONLY the 8 installable
    # skills, so a standard no-filter `npx skills add ... -g -y` can
    # never register the 131 sources or duplicate triggers.
    INSTALLABLE = {"sads", "sads-process", "sads-foundations",
                   "sads-components", "sads-flows", "sads-backend",
                   "sads-nonweb", "sads-qa-ship"}
    if {p.name for p in installable} != INSTALLABLE:
        err("SYNC", "skills/",
            f"skills/ must contain exactly the 8 installable skills "
            f"{sorted(INSTALLABLE)}, found {sorted(p.name for p in installable)}; "
            "canonical sub-skills belong in src/skills/")
    overlap = {p.name for p in installable} & {p.name for p in sources}
    if overlap:
        err("SYNC", "src/skills/", f"skill in both skills/ and src/skills/: {sorted(overlap)}")
    if not sources:
        err("SCHEMA", "src/skills/", "no canonical sub-skills under src/skills/")
    # Umbrella packs are generated index skills (scripts/build-umbrellas.py)
    # bundling the canonical sub-skills as references. They are real
    # installable skills, but they are not sub-skills: tier tables, pools,
    # and bundles cover the canonical sub-skills only, and a separate
    # sync check below verifies every generated copy.
    UMBRELLAS = {
        "sads-process", "sads-foundations", "sads-components", "sads-flows",
        "sads-backend", "sads-nonweb", "sads-qa-ship",
    }
    umbrellas = names & UMBRELLAS
    if umbrellas != UMBRELLAS:
        err("SYNC", "skills/",
            f"umbrella packs missing: {sorted(UMBRELLAS - names)}")
    sub = {p.name for p in sources}
    if not folders:
        err("SCHEMA", "skills/", "no skills found under skills/ or src/skills/")
    docs = {}
    for label in ("SOURCES.md", "README.md", "AGENTS.md"):
        path = ROOT / label
        docs[label] = path.read_text(encoding="utf-8") if path.exists() else ""
        if not path.exists():
            err("SYNC", label, "file missing")
    router_path = SKILLS / "sads" / "SKILL.md"
    router = router_path.read_text(encoding="utf-8") if router_path.exists() else ""
    routing_path = SKILLS / "sads" / "references" / "routing.md"
    routing = routing_path.read_text(encoding="utf-8") if routing_path.exists() else ""
    if not routing.strip():
        err("SYNC", "skills/sads/references/routing.md", "routing reference missing or empty")
    catalog_path = SKILLS / "sads" / "references" / "catalog.md"
    catalog = catalog_path.read_text(encoding="utf-8") if catalog_path.exists() else ""
    if not catalog.strip():
        err("SYNC", "skills/sads/references/catalog.md", "catalog missing or empty")
    # Router & AGENTS.md size caps (anti-bloat & anti-24KB-truncation guards).
    if router and len(router.encode("utf-8")) > 14000:
        err("HYGIENE", "skills/sads/SKILL.md",
            f"router {len(router.encode('utf-8'))} bytes (>14000 byte limit)")
    if router and len(router.splitlines()) > 240:
        err("HYGIENE", "skills/sads/SKILL.md",
            f"router {len(router.splitlines())} lines (>240 line limit)")
    if docs["AGENTS.md"] and len(docs["AGENTS.md"].encode("utf-8")) > 20000:
        err("HYGIENE", "AGENTS.md",
            f"AGENTS.md {len(docs['AGENTS.md'].encode('utf-8'))} bytes "
            "(>20000 byte anti-truncation limit)")

    # ---- [SCHEMA] + collect per-skill data
    descriptions, use_when, kw_sets = {}, {}, {}
    for folder in folders:
        base = "skills" if folder.parent == SKILLS else "src/skills"
        loc = f"{base}/{folder.name}/SKILL.md"
        skill_file = folder / "SKILL.md"
        if not skill_file.exists():
            err("SCHEMA", f"{base}/{folder.name}/", "SKILL.md missing")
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
        if len(desc) > 140:
            warn("HYGIENE", loc, f"description {len(desc)} chars (>140, Level 0 token cost)")
        if folder.name != "sads" and len(text) > 16000:
            warn("HYGIENE", loc, f"SKILL.md {len(text)} chars (>16000, Level 2 token cost; move detail to references/)")
        for section in REQUIRED_SECTIONS:
            if section not in text:
                err("SCHEMA", loc, f"missing section {section!r}")
        if not re.search(r"use when", text, re.I):
            err("SCHEMA", loc, "missing 'Use when' trigger")
        if not re.search(r"do not use when", text, re.I):
            err("SCHEMA", loc, "missing 'Do NOT use when' boundary")
        if folder.name != "sads" and "## Anti-patterns" not in text:
            err("SCHEMA", loc, "missing '## Anti-patterns' section")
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
                err("SCHEMA", f"{base}/{folder.name}/references/do-and-dont.md",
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
    for marker in ("Tier 0", "Tier 1", "Tier 2", "Tier 3", "Tier 4",
                   "Context budget", "Conflict resolution hierarchy", "max 8"):
        if marker not in router:
            err("SYNC", "skills/sads/SKILL.md", f"router missing {marker!r}")
    # Tier membership + trigger/skip tables live in references/catalog.md
    # and static routing pools/bundles live in references/routing.md so the
    # router and AGENTS.md stay lean; validate parity across them here.
    if "references/catalog.md" not in router:
        err("SYNC", "skills/sads/SKILL.md", "router does not link references/catalog.md")
    if "references/routing.md" not in router:
        err("SYNC", "skills/sads/SKILL.md", "router does not link references/routing.md")

    def tier_map(text, row_re, loc):
        """tier number -> [slugs], validating heading counts."""
        result = {}
        parts = re.split(r"^### Tier (\d+): (.+?)(?: \((\d+) Skills\))?$",
                         text, flags=re.M)
        # parts: [pre, num, name, count, body, num, name, count, body, ...]
        for i in range(1, len(parts) - 3, 4):
            tier, _name, count, body = int(parts[i]), parts[i+1], parts[i+2], parts[i+3]
            # body ends at next ## heading
            body = re.split(r"^## ", body, flags=re.M)[0]
            slugs = re.findall(row_re, body, re.M)
            if tier in result:
                err("SYNC", loc, f"Tier {tier} heading appears twice")
            result[tier] = slugs
            if count is not None and int(count) != len(slugs):
                err("SYNC", loc,
                    f"Tier {tier} heading says {count} skills, table has {len(slugs)}")
        return result

    catalog_tiers = tier_map(catalog, r"^\| `([a-z0-9-]+)` \|",
                             "skills/sads/references/catalog.md")
    if sorted(catalog_tiers) != [0, 1, 2, 3, 4]:
        err("SYNC", "skills/sads/references/catalog.md",
            f"expected tiers 0-4, found {sorted(catalog_tiers)}")
    rows = [s for tier in sorted(catalog_tiers) for s in catalog_tiers[tier]]
    row_counts = Counter(rows)
    tier_of = {}
    for tier, slugs in catalog_tiers.items():
        for s in slugs:
            tier_of.setdefault(s, tier)
    for name in sorted(sub):
        if row_counts.get(name, 0) == 0:
            err("SYNC", "skills/sads/references/catalog.md",
                f"{name} not in catalog tier tables")
        elif row_counts[name] > 1:
            err("SYNC", "skills/sads/references/catalog.md",
                f"{name} listed {row_counts[name]}x in catalog tier tables")
        if f"`{name}`" not in routing:
            err("SYNC", "skills/sads/references/routing.md",
                f"{name} not reachable in routing.md pools/bundles/tier lists")
    for name in sorted(set(rows) - sub):
        err("SYNC", "skills/sads/references/catalog.md",
            f"catalog lists non-existent or non-sub-skill {name}")

    # Wrong-tier placement: routing.md tier lists must match catalog.
    if "skills/sads/references/catalog.md" not in docs["README.md"]:
        err("SYNC", "README.md", "minimal README must link the catalog")
    for ref_link in ("skills/sads/references/catalog.md",
                     "skills/sads/references/routing.md"):
        if ref_link not in docs["AGENTS.md"]:
            err("SYNC", "AGENTS.md", f"AGENTS.md must link {ref_link}")
    for inst in sorted(INSTALLABLE):
        if f"`{inst}`" not in docs["AGENTS.md"]:
            err("SYNC", "AGENTS.md",
                f"installable skill `{inst}` missing from AGENTS.md")
    routing_tiers = {}
    for m in re.finditer(r"^- \*\*Tier (\d+): .+? \((\d+) Skills\):\*\* (.*)$",
                         routing, re.M):
        slugs = re.findall(r"`([a-z0-9-]+)`", m.group(3))
        routing_tiers[int(m.group(1))] = slugs
        if int(m.group(2)) != len(slugs):
            err("SYNC", "skills/sads/references/routing.md",
                f"Tier {m.group(1)} heading says {m.group(2)} skills, "
                f"list has {len(slugs)}")
    if sorted(routing_tiers) != [0, 1, 2, 3, 4]:
        err("SYNC", "skills/sads/references/routing.md",
            f"expected tiers 0-4, found {sorted(routing_tiers)}")
    seen = Counter(s for slugs in routing_tiers.values() for s in slugs)
    for name in sorted(sub):
        if seen.get(name, 0) != 1:
            err("SYNC", "skills/sads/references/routing.md",
                f"{name} appears {seen.get(name, 0)}x in tier lists")
        elif name in tier_of:
            placed = [t for t, slugs in routing_tiers.items() if name in slugs][0]
            if placed != tier_of[name]:
                err("SYNC", "skills/sads/references/routing.md",
                    f"{name} in Tier {placed}, catalog says Tier {tier_of[name]}")

    # Count lines must match disk: 8 installable (router + packs) in
    # skills/, canonical sub-skills in src/skills/.
    total, n_sub, n_umb = len(folders), len(sub), len(umbrellas)
    n_inst = len(installable)
    tier_counts = "/".join(str(len(catalog_tiers.get(t, []))) for t in range(5))
    version = (ROOT / "VERSION").read_text(encoding="utf-8") \
        if (ROOT / "VERSION").exists() else ""
    handoff_path = ROOT / "docs" / "internal" / "HANDOFF.md"
    handoff = handoff_path.read_text(encoding="utf-8") \
        if handoff_path.exists() else ""
    count_checks = [
        ("README.md", docs["README.md"],
         rf"{n_sub} UI/UX and development agent sub-skills"),
        ("README.md", docs["README.md"],
         rf"{n_inst} installable skills = 1 router \+ {n_umb} umbrella packs"),
        ("README.md", docs["README.md"],
         rf"{n_sub} source sub-skills in `src/skills/`"),
        ("skills/sads/SKILL.md", router, rf"Route across {n_sub} sub-skills"),
        ("skills/sads/references/catalog.md", catalog,
         rf"Complete {n_sub}-Skill Routing Map"),
        ("VERSION", version,
         rf"skills: {n_inst} installable \(1 router \+ {n_umb} umbrella packs\) from {n_sub} source sub-skills"),
        ("docs/internal/HANDOFF.md", handoff,
         rf"{n_inst} installable skills = 1 router \(`sads`\) \+ {n_umb} umbrella packs; {n_sub} source sub-skills in `src/skills/`"),
        ("docs/internal/HANDOFF.md", handoff, rf"Tiers: {tier_counts} \(Tier 0/1/2/3/4\)"),
    ]
    for loc, text, pattern in count_checks:
        if not re.search(pattern, text):
            err("SYNC", loc, f"count line stale: expected /{pattern}/")

    # Pool & catalog reachability in routing.md: every sub-skill must be
    # reachable via Step 0 pools / always-eligible lines, zero orphan/typo
    # slugs anywhere in Priority Skill Pool, Default Skip List, or lists,
    # and no slug duplicated or placed in both Pool and Skip on one row.
    pool_slugs = set()
    skip_slugs = set()
    for m in re.finditer(
            r"^\| (?:Marketing Site|SaaS App|E-Commerce|Printable / Docs|"
            r"Development / Backend & Process) \| (.*?) \| (.*?) \|$",
            routing, re.M):
        p_slugs = re.findall(r"`([a-z0-9-]+)`", m.group(1))
        s_slugs = re.findall(r"`([a-z0-9-]+)`", m.group(2))
        for s, c in Counter(p_slugs).items():
            if c > 1:
                err("SYNC", "skills/sads/references/routing.md",
                    f"{s} listed {c}x in one Step 0 Priority Skill Pool")
        for s, c in Counter(s_slugs).items():
            if c > 1:
                err("SYNC", "skills/sads/references/routing.md",
                    f"{s} listed {c}x in one Step 0 Default Skip List")
        overlap_row = sorted(set(p_slugs) & set(s_slugs))
        if overlap_row:
            err("SYNC", "skills/sads/references/routing.md",
                f"Step 0 row lists {overlap_row} in both Pool and Skip")
        pool_slugs.update(p_slugs)
        skip_slugs.update(s_slugs)
    for m in re.finditer(
            r"^- \*\*(?:Always-Eligible|Pool-exempt|Explicit-feature)[^\n]*$",
            routing, re.M):
        pool_slugs.update(re.findall(r"`([a-z0-9-]+)`", m.group(0)))
    for name in sorted(sub - pool_slugs):
        err("SYNC", "skills/sads/references/routing.md",
            f"{name} in no Step 0 pool and no always-eligible/explicit list")
    for unknown in sorted((pool_slugs | skip_slugs) - sub):
        err("SYNC", "skills/sads/references/routing.md",
            f"Step 0 pool/skip/always-eligible lists unknown or orphan slug {unknown!r}")

    # Bundle size: starter bundles in routing.md must fit the max-8 budget.
    if "## Quick-Route Task Bundles" not in routing or "## Tier Index" not in routing:
        err("SYNC", "skills/sads/references/routing.md",
            "missing '## Quick-Route Task Bundles' or '## Tier Index' heading")
        bundle_section = ""
    else:
        bundle_section = routing.split("## Quick-Route Task Bundles", 1)[-1] \
            .split("## Tier Index", 1)[0]
    for m in re.finditer(r"^\| \*\*(.+?)\*\* \| (.*) \|$",
                         bundle_section, re.M):
        slugs = re.findall(r"`([a-z0-9-]+)`", m.group(2))
        if len(slugs) > 8:
            err("SYNC", "skills/sads/references/routing.md",
                f"bundle {m.group(1)!r} lists {len(slugs)} skills (>8 budget)")
        for s in slugs:
            if s not in names:
                err("SYNC", "skills/sads/references/routing.md",
                    f"bundle {m.group(1)!r} lists non-existent skill {s}")

    for label, doc in docs.items():
        linked = set(re.findall(r"(?:src/)?skills/([a-z0-9-]+)/SKILL\.md", doc))
        for name in sorted(linked - names):
            err("SYNC", label, f"links non-existent skill {name}")
        for name in sorted(names):
            if label not in ("README.md", "AGENTS.md") and name not in linked:
                # README/AGENTS link catalog.md & routing.md instead of repeating 131 rows.
                err("SYNC", label, f"{name} has no SKILL.md entry (src/skills/ or skills/)")
    if "Oct–Nov 2026" in docs["README.md"] or "Oct-Nov 2026" in docs["README.md"]:
        err("HYGIENE", "README.md", "vague source date 'Oct–Nov 2026' remains")
    if "docs/internal/PENDING.md" not in docs["README.md"]:
        err("HYGIENE", "README.md", "docs/internal/PENDING.md not linked")

    # ---- [REFS]
    for folder in folders:
        for rel in ("SKILL.md", "references/do-and-dont.md",
                    "references/catalog.md", "references/routing.md"):
            path = folder / rel
            if not path.exists():
                continue
            raw = path.read_text(encoding="utf-8")
            text = strip_fences(raw)
            loc = f"{"skills" if folder.parent == SKILLS else "src/skills"}/{folder.name}/{rel}"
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


    # ---- [SYNC] umbrella packs must match their canonical sub-skills.
    # Generated copies are verified byte-for-byte against
    # scripts/build-umbrellas.py expected_files(); the seven packs must
    # partition the sub-skills exactly once (no member missing, doubled,
    # or invented), and no extra file may hide in a pack.
    build_path = ROOT / "scripts" / "build-umbrellas.py"
    if not build_path.exists():
        err("SYNC", "scripts/build-umbrellas.py",
            "umbrella generator missing; packs cannot be verified")
    else:
        try:
            spec = importlib.util.spec_from_file_location(
                "build_umbrellas", build_path)
            build = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(build)
            packs = build.membership()
            members = [s for slugs in packs.values() for s in slugs]
            if sorted(packs) != sorted(UMBRELLAS):
                err("SYNC", "scripts/build-umbrellas.py",
                    f"generator packs {sorted(packs)} != expected umbrellas")
            dupes = [s for s, c in Counter(members).items() if c > 1]
            if dupes:
                err("SYNC", "scripts/build-umbrellas.py",
                    f"sub-skills in multiple umbrella packs: {sorted(dupes)}")
            if set(members) != sub:
                err("SYNC", "scripts/build-umbrellas.py",
                    "umbrella membership is not a partition of sub-skills: "
                    f"missing {sorted(sub - set(members))}, "
                    f"unknown {sorted(set(members) - sub)}")
            expected = build.expected_files()
            for path, content in sorted(expected.items()):
                loc = str(path.relative_to(ROOT))
                if not path.exists():
                    err("SYNC", loc, "generated umbrella file missing; "
                        "run python3 scripts/build-umbrellas.py")
                elif path.read_text(encoding="utf-8") != content:
                    err("SYNC", loc, "generated umbrella file stale vs "
                        "canonical sub-skill; run "
                        "python3 scripts/build-umbrellas.py")
            # Hash parity: each generated copy embeds sha256 of its
            # canonical source; verify independently of byte sync so a
            # regenerated-but-wrong copy still fails.
            for path, content in sorted(expected.items()):
                on_disk = path.read_text(encoding="utf-8") if path.exists() else content
                m = re.search(r"Canonical source: (src/skills/[^ ]+) sha256:([0-9a-f]{64})", on_disk)
                if not m:
                    continue
                canonical = ROOT / m.group(1)
                if not canonical.exists():
                    err("SYNC", str(path.relative_to(ROOT)),
                        f"canonical source {m.group(1)} missing (hash parity)")
                elif hashlib.sha256(canonical.read_bytes()).hexdigest() != m.group(2):
                    err("SYNC", str(path.relative_to(ROOT)),
                        f"sha256 parity failed vs {m.group(1)}; run "
                        "python3 scripts/build-umbrellas.py")
            for path in build.stale_files(expected):
                err("SYNC", str(path.relative_to(ROOT)),
                    "extra file in generated umbrella pack; run "
                    "python3 scripts/build-umbrellas.py")
            # Explicit pack index & reference parity for every canonical sub-skill.
            for pack_name, member_slugs in sorted(packs.items()):
                pack_skill = (SKILLS / pack_name / "SKILL.md").read_text(encoding="utf-8") \
                    if (SKILLS / pack_name / "SKILL.md").exists() else ""
                all_links = set(re.findall(r"\]\(references/([a-z0-9-]+)\.md\)", pack_skill))
                indexed = {s for s in all_links if not s.endswith("do-and-dont")}
                dnd_links = {s[:-len("-do-and-dont")] for s in all_links if s.endswith("-do-and-dont")}
                missing_idx = sorted(set(member_slugs) - indexed)
                extra_idx = sorted((indexed | dnd_links) - set(member_slugs))
                if missing_idx:
                    err("SYNC", f"skills/{pack_name}/SKILL.md",
                        f"missing pack index link(s): {missing_idx}")
                if extra_idx:
                    err("SYNC", f"skills/{pack_name}/SKILL.md",
                        f"orphan/unknown pack index link(s): {extra_idx}")
                for mslug in member_slugs:
                    if not (SKILLS / pack_name / "references" / f"{mslug}.md").exists():
                        err("SYNC", f"skills/{pack_name}/references/{mslug}.md",
                            "member sub-skill missing from umbrella references/")
        except Exception as exc:  # generator/catalog broken: report, not crash
            err("SYNC", "scripts/build-umbrellas.py",
                f"umbrella sync check failed to run: {exc}")

    # ---- [SECURITY] public registry files must never carry secrets.
    # CREATORS.md stays public by owner decision (creator registry only);
    # this guard is the compensating control. Never echo the matched value.
    secret_patterns = [
        ("email address", re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")),
        ("GitHub token", re.compile(r"\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b")),
        ("API key (sk-)", re.compile(r"\bsk-[A-Za-z0-9_-]{20,}\b")),
        ("AWS access key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
        ("Slack token", re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b")),
        ("private key block", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
        ("bearer token", re.compile(r"(?i)\bbearer\s+[A-Za-z0-9._-]{20,}")),
        ("credential assignment", re.compile(
            r"(?i)\b(password|passwd|api[_-]?key|access[_-]?token|auth[_-]?token|"
            r"client[_-]?secret)\s*[:=]\s*\S+")),
    ]
    for label in ("CREATORS.md", "docs/internal/PENDING.md",
                  "docs/internal/HANDOFF.md"):
        path = ROOT / label
        if not path.exists():
            continue
        for lineno, line in enumerate(
                path.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            for kind, pattern in secret_patterns:
                if pattern.search(line):
                    err("SECURITY", f"{label}:{lineno}",
                        f"possible {kind} in public registry file; "
                        "remove it (value not shown)")
    # Deterministic scripts ship inside the router skill so `npx skills add`
    # installs them; root copies would not reach other projects.
    for script in ("sads-gate.mjs", "sads-hook.mjs", "sads-update-check.mjs",
                   "sads-steer.mjs", "sads-slop-check.mjs", "sads-feedback.mjs"):
        if not (SKILLS / "sads" / "scripts" / script).exists():
            err("HYGIENE", f"skills/sads/scripts/{script}",
                "deterministic script missing from router skill (packaging)")
    for stale in ("sads-gate.py", "sads-update-check.py"):
        if (ROOT / "scripts" / stale).exists():
            err("HYGIENE", f"scripts/{stale}",
                "stale root script; canonical copy is skills/sads/scripts/*.mjs")

    errors = [f for f in findings if f[0] == "ERROR"]
    warns = [f for f in findings if f[0] == "WARN"]
    if args.json:
        print(json.dumps({
            "skills": len(folders), "errors": len(errors), "warnings": len(warns),
            "findings": [{"level": l, "category": c, "location": loc, "message": m}
                         for l, c, loc, m in findings]}, indent=2))
    else:
        for cat in ("SCHEMA", "SYNC", "REFS", "TRIGGERS", "HYGIENE", "SECURITY"):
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

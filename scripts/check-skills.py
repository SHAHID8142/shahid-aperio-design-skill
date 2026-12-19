#!/usr/bin/env python3
"""Validate every skill in skills/ before commit.

Per skill folder:
- SKILL.md exists; frontmatter name (kebab-case, = folder) + description
- Use when / Do NOT use when triggers present
- Rules / Checklist / Verify / Source sections; Verify has >=3 numbered checks
- [Enhancement] labelling present (sub-skills)
- references/do-and-dont.md with Do / Don't / Why and Bad vs Good snippet
- internal cross-references (`skill-name`) resolve to real skills
- listed exactly in README.md, AGENTS.md, SOURCES.md, skills/sads/SKILL.md
Router: tier headings, context budget, conflict hierarchy present.
README: no vague "Oct–Nov 2026" source dates; PENDING.md linked.
"""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
REQUIRED_SECTIONS = ["## When to use", "## Rules", "## Checklist", "## Verify", "## Source"]


def frontmatter(text: str) -> dict:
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


def main() -> int:
    errors = []
    sources = (ROOT / "SOURCES.md").read_text(encoding="utf-8")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    agents = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
    router = (SKILLS / "sads" / "SKILL.md").read_text(encoding="utf-8")
    folders = sorted(p for p in SKILLS.iterdir() if p.is_dir())
    names = {p.name for p in folders}
    if not folders:
        errors.append("no skills found under skills/")
    for marker in ("Tier 1", "Tier 2", "Tier 3", "Context budget",
                   "Conflict resolution hierarchy", "max 8"):
        if marker not in router:
            errors.append(f"sads router: missing {marker!r}")
    if "Oct–Nov 2026" in readme or "Oct-Nov 2026" in readme:
        errors.append("README.md: vague source date 'Oct–Nov 2026' remains")
    if "PENDING.md" not in readme:
        errors.append("README.md: PENDING.md not linked")
    for folder in folders:
        skill_file = folder / "SKILL.md"
        if not skill_file.exists():
            errors.append(f"{folder.name}: SKILL.md missing")
            continue
        text = skill_file.read_text(encoding="utf-8")
        fields = frontmatter(text)
        if fields.get("name", "") != folder.name:
            errors.append(f"{folder.name}: frontmatter name != folder name")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", folder.name):
            errors.append(f"{folder.name}: folder name is not kebab-case")
        if len(fields.get("description", "")) < 40:
            errors.append(f"{folder.name}: description missing or too short")
        for section in REQUIRED_SECTIONS:
            if section not in text:
                errors.append(f"{folder.name}: missing section {section!r}")
        if "**Use when:**" not in text:
            errors.append(f"{folder.name}: missing 'Use when' trigger")
        if "**Do NOT use when:**" not in text:
            errors.append(f"{folder.name}: missing 'Do NOT use when' boundary")
        verify = text.split("## Verify", 1)[-1].split("## Source", 1)[0]
        checks = re.findall(r"^\d+\. ", verify, re.M)
        if len(checks) < 3:
            errors.append(f"{folder.name}: Verify needs >=3 numbered checks, has {len(checks)}")
        if folder.name != "sads" and "[Enhancement]" not in text:
            errors.append(f"{folder.name}: no [Enhancement]-labelled addition")
        for ref in set(re.findall(r"`([a-z]+(?:-[a-z]+)+)`", text)):
            if ref in names or ref in ("aria-live", "aria-label", "aria-busy",
                                       "aria-invalid", "aria-hidden", "aria-modal",
                                       "aria-selected", "aria-expanded",
                                       "aria-describedby", "aria-activedescendant",
                                       "aria-disabled"):
                continue
            # only flag refs that look like skill names in see/use contexts
            if re.search(rf"(see|use) `{ref}`", text):
                errors.append(f"{folder.name}: cross-reference `{ref}` does not resolve")
        reference = folder / "references" / "do-and-dont.md"
        if not reference.exists():
            errors.append(f"{folder.name}: references/do-and-dont.md missing")
        else:
            ref_text = reference.read_text(encoding="utf-8")
            for marker in ("**Do:**", "**Don't:**", "**Why:**", "## Bad vs Good", "```"):
                if marker not in ref_text:
                    errors.append(f"{folder.name}: reference missing {marker}")
        if "references/do-and-dont.md" not in text:
            errors.append(f"{folder.name}: SKILL.md does not link its reference")
        for label, doc in (("SOURCES.md", sources), ("README.md", readme),
                           ("AGENTS.md", agents), ("sads/SKILL.md", router)):
            if folder.name not in doc:
                errors.append(f"{folder.name}: not listed in {label}")
    if errors:
        print("FAIL")
        for error in errors:
            print(f"- {error}")
        return 1
    print(f"PASS: {len(folders)} skill(s) valid")
    for folder in folders:
        print(f"- {folder.name}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Validate every skill in skills/ before commit.

Checks, per skill folder:
- SKILL.md exists
- YAML frontmatter has name and description
- name is kebab-case and matches the folder name
- body has When to use / Rules / Checklist / Verify sections
- the skill is listed in SOURCES.md and README.md
- references/do-and-dont.md exists with Do / Don't / Why guidance
"""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SKILLS = ROOT / "skills"
REQUIRED_SECTIONS = ["## When to use", "## Rules", "## Checklist", "## Verify"]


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
    folders = sorted(p for p in SKILLS.iterdir() if p.is_dir())
    if not folders:
        errors.append("no skills found under skills/")
    for folder in folders:
        skill_file = folder / "SKILL.md"
        if not skill_file.exists():
            errors.append(f"{folder.name}: SKILL.md missing")
            continue
        text = skill_file.read_text(encoding="utf-8")
        fields = frontmatter(text)
        name = fields.get("name", "")
        if name != folder.name:
            errors.append(f"{folder.name}: frontmatter name {name!r} != folder name")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", folder.name):
            errors.append(f"{folder.name}: folder name is not kebab-case")
        if len(fields.get("description", "")) < 40:
            errors.append(f"{folder.name}: description missing or too short")
        for section in REQUIRED_SECTIONS:
            if section not in text:
                errors.append(f"{folder.name}: missing section {section!r}")
        reference = folder / "references" / "do-and-dont.md"
        if not reference.exists():
            errors.append(f"{folder.name}: references/do-and-dont.md missing")
        else:
            ref_text = reference.read_text(encoding="utf-8")
            for marker in ("**Do:**", "**Don't:**", "**Why:**"):
                if marker not in ref_text:
                    errors.append(f"{folder.name}: reference missing {marker}")
        if "references/do-and-dont.md" not in text:
            errors.append(f"{folder.name}: SKILL.md does not link its reference")
        if folder.name not in sources:
            errors.append(f"{folder.name}: not listed in SOURCES.md")
        if folder.name not in readme:
            errors.append(f"{folder.name}: not listed in README.md")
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

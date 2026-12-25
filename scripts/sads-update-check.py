#!/usr/bin/env python3
"""Deterministic 24-hour timestamp gate for SADS self-update checks.

No network access. The agent runs this first; only when it prints DUE does
the agent run the actual update check (`npx skills check` or VERSION
comparison), ask the owner, and then record the check. This keeps an LLM
with no reliable clock from either nagging every session or forgetting.

Usage:
    sads-update-check.py            # exit 0 + DUE, or exit 1 + NOT_DUE
    sads-update-check.py --record   # stamp now after a completed check
    sads-update-check.py --json

State file: ~/.sads-last-check (override with --path or $SADS_LAST_CHECK).
Missing or unreadable/corrupt state is DUE. A future timestamp is NOT_DUE
(clock skew must not cause repeated network checks).
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path


def parse_time(value: str) -> datetime | None:
    value = value.strip()
    if not value:
        return None
    # Accept a bare epoch too, so other tooling can stamp the same file.
    try:
        return datetime.fromtimestamp(float(value), tz=timezone.utc)
    except (ValueError, OverflowError, OSError):
        pass
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--path", default=os.environ.get("SADS_LAST_CHECK", "~/.sads-last-check"))
    parser.add_argument("--hours", type=float, default=24.0, help="Minimum hours between checks (default: 24)")
    parser.add_argument("--record", action="store_true", help="Record a completed check now and exit 0")
    parser.add_argument("--now", help="Override current time (ISO 8601 or epoch); for tests")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    path = Path(args.path).expanduser()
    now = parse_time(args.now) if args.now else datetime.now(timezone.utc)
    if now is None:
        print("FAIL: --now is not a valid ISO 8601 time or epoch", file=sys.stderr)
        return 2

    if args.record:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(now.isoformat().replace("+00:00", "Z") + "\n", encoding="utf-8")
        result = {"recorded": True, "path": str(path), "checked_at": now.isoformat()}
        print(json.dumps(result) if args.json else f"RECORDED {result['checked_at']} -> {path}")
        return 0

    last: datetime | None = None
    reason = "no previous check recorded"
    if path.is_file():
        try:
            last = parse_time(path.read_text(encoding="utf-8", errors="replace"))
        except OSError:
            last = None
        reason = "previous timestamp unreadable/corrupt" if last is None else "previous check recorded"

    due_at = None
    due = True
    if last is not None:
        due_at = last + timedelta(hours=args.hours)
        due = now >= due_at
        reason = "24h elapsed" if due else "checked within the last 24h"
        if last > now:
            due = False
            reason = "timestamp is in the future (clock skew); not due"

    result = {
        "due": due,
        "path": str(path),
        "last_check": last.isoformat() if last else None,
        "due_at": due_at.isoformat() if due_at else None,
        "reason": reason,
    }
    if args.json:
        print(json.dumps(result, indent=2))
    elif due:
        print(f"DUE: {reason}; run the SADS update check, ask owner, then --record")
    else:
        print(f"NOT_DUE: {reason}; next due {result['due_at']}")
    return 0 if due else 1


if __name__ == "__main__":
    sys.exit(main())

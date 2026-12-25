# Reference: CLI tool design — what to do, what not to do

How to design this well, and how not to. Read this with
`../SKILL.md`. Owner-requested 2026-12-25 (non-web gap from the
Gemini re-audit); standards-based [Enhancement] throughout —
POSIX stream/exit conventions, the `NO_COLOR` convention, semver
for public surfaces. Nothing copied from an external source.

## 1. Help is the preview

**Do:** Make `--help` work on the tool and every subcommand:
one-line purpose, usage, options with real defaults, and 2–3
copy-pasteable examples. Generate it from the same definitions
the parser uses.

**Don't:** Ship help that lists flags without defaults or
examples, or that drifts from actual behaviour because it is
hand-maintained prose.

**Why:** For a CLI, help text is the interface preview and the
first documentation most users ever read. Wrong help is a broken
interface, not a docs typo.

## 2. stdout is data, stderr is talk

**Do:** Print requested results to stdout; progress, warnings,
prompts, and errors to stderr. Render spinners only when stderr
is a terminal.

**Don't:** Mix "Processing…", banners, or "Done!" into stdout.

**Why:** The moment output is piped or redirected, talk becomes
data corruption. `tool list > names.txt` must contain names.

## 3. Exit codes are an API

**Do:** 0 for success, non-zero for any failure including
partial; a small documented set (1 general, 2 usage) plus
tool-specific codes only where scripts act differently.

**Don't:** Print an error and exit 0, or invent a new code per
error message.

**Why:** Scripts and CI branch on exit codes, not prose. A
false 0 lets a pipeline march on into damage; code sprawl makes
branching impossible.

## 4. Machine-readable output

**Do:** Offer `--json` on every listing/reporting command with a
stable schema; JSON errors carry a stable code field; no colour
or progress in JSON mode.

**Don't:** Force scripts to scrape the human table, or rename
JSON fields in a patch release.

**Why:** Human layout should be free to improve; the JSON schema
is a contract other people's code depends on.

## 5. Config precedence

**Do:** Flag > environment > project config > user config >
default, documented in help, with a way to print the effective
config (secrets masked). Secrets from env/secret store.

**Don't:** Accept secrets as flag values, or let precedence be
whatever the code happens to do this release.

**Why:** Flag values land in shell history and process lists.
Undocumented precedence turns "why that value?" into archaeology.

## 6. Destructive commands

**Do:** `--dry-run` prints exact targets and counts and changes
nothing; interactive runs confirm naming target and count, Enter
means No; `--yes` is the explicit script path.

**Don't:** Confirm with a vague "Are you sure?", default to Yes,
or require `--force` for ordinary non-destructive work.

**Why:** People confirm what they can see. A named target and
count is checkable; a vague prompt is a reflex click.

## 7. Idempotency

**Do:** Make init/sync/apply converge; a second run reports
"already up to date" and exits 0. Guard non-idempotent actions
with an operation id or key.

**Don't:** Error with "already exists", duplicate records, or
re-send/re-charge on a retry.

**Why:** Retries are normal: CI re-runs, humans double-invoke,
networks drop mid-command. Safe repetition is what makes
automation trustworthy.

## 8. TTY detection, prompts, colour

**Do:** Prompt, page, spin, and colourise only when the relevant
stream is a terminal. Honour `NO_COLOR`, `--no-color`, and
`TERM=dumb`. Pair colour with a word or symbol. Without a TTY,
fail fast naming the flag that supplies the missing answer.

**Don't:** Prompt where nobody can answer, or let colour be the
only difference between success and error.

**Why:** A hung CI job on invisible input is the worst CLI
failure mode; colour vanishes in log files, words do not.

## 9. Actionable errors

**Do:** Name what failed, the offending value, why, and the next
step — ideally the corrected command. Suggest the nearest real
flag for typos. Stack traces behind `--verbose`.

**Don't:** Print "Invalid input", an apology, or a raw stack
trace as the default error.

**Why:** The error message is the support desk. It either
unblocks the user in one line or generates a ticket.

## 10. Versioning and install

**Do:** Semver the tool; treat flags, exit codes, and JSON
fields as public API; deprecate with a stderr warning naming the
replacement and removal version. One obvious install path per
platform, checksums/signatures, clean uninstall, explicit
self-update only.

**Don't:** Rename a flag in a patch release, or download updates
silently mid-command.

**Why:** Other people's scripts are your users too. Breaking
them silently is breaking the product.

## Bad vs Good

**Bad:** a friendly tool that cannot be scripted.

```text
$ tool clean
✨ CleanMaster v2 — let's tidy up!
Scanning... [spinner written to stdout]
Found some files. Delete them? [Y/n]      <- hangs in CI
Deleted! (exit code 0 even when 3 files failed)
$ tool list > names.txt   # names.txt contains the banner + spinner
```

**Good:** same job, designed for person and script.

```text
$ tool clean --dry-run
Would delete 14 files (212 MB) from ./build:
  build/app.js
  build/app.js.map
  ... 12 more (full list with --verbose)
Nothing deleted. Re-run without --dry-run to proceed.

$ tool clean --yes --json
{"deleted":14,"bytes":222298112,"failed":[]}   # stdout; exit 0

$ tool clean --yes   # in CI, 2 files locked
error: could not delete build/app.js (locked by another process)
       12 of 14 deleted. Re-run to retry the rest.   # stderr; exit 1
```

## Quick test

Ask: "Run it in CI with stdin closed, pipe its output to a file,
run it twice, and make it fail." Pass = no hang, file contains
data only, second run is a no-op success, failure exits non-zero
with an actionable message. Any other result is a CLI that only
works at a desk.

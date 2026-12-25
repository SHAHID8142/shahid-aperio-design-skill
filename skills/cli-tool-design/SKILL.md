---
name: cli-tool-design
description: Design CLIs people and scripts trust: help, flags, exit codes, JSON, dry-run. Use when building command-line tools.
---

# CLI tool design

A command-line tool has two users at once: a person at a terminal
and a script or CI job that will never read prose. Design for both
from the first command. The failure this prevents: a tool that
looks friendly interactively, then hangs a pipeline waiting for a
prompt, prints progress into the data stream, exits 0 after
failing, and breaks every script that parsed its output when a
label changes. The preview surface for this archetype is help
text plus sample runs, not a screen mockup.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Building or redesigning a CLI, a subcommand, or its flag surface.
- Adding machine-readable output, config files, or shell completion.
- A tool will run in scripts, CI, cron, or another program's pipe.
- Packaging, versioning, or documenting a tool for other people.

**Do NOT use when:** the surface is a web or desktop GUI (use
`app-shell-navigation` or `desktop-plugin-design`), the contract
is an HTTP API (use `rest-api-design`), or the work is only the
pipeline that runs the tool (use `cicd-observability`). A one-off
personal script nobody else runs needs only the safety rules:
dry-run, exit codes, and no silent destruction.

## Rules

1. **Commands are verbs, flags are modifiers.** [Enhancement]
   Shape: `tool <verb> <noun> [flags]`, e.g. `tool export invoices
   --format csv`. Subcommands for distinct jobs, flags for options
   of one job; never a flag that secretly switches the whole job.
   Positional arguments only for the obvious primary input (the
   file, the name); everything else is a named flag, because
   positionals cannot be reordered, defaulted, or deprecated
   gracefully. Every flag has a long form (`--output`); short
   forms (`-o`) only for the few typed daily. No flag means two
   things in different subcommands.
2. **Help is the preview and the manual's front door.** `--help`
   and `-h` work on the tool and every subcommand, exit 0, and
   print to stdout. First line: what it does. Then usage, then
   options with defaults shown, then 2–3 copy-pasteable examples
   covering the common jobs. Help shows the real defaults and
   allowed values, generated from the same definitions the parser
   uses, so help can never drift from behaviour. Running with no
   arguments: show help (exit 0) if the tool needs a command;
   never start doing work by surprise.
3. **Exit codes are an API.** 0 = success, non-zero = failure,
   always, including partial failure. [Enhancement] Document a
   small stable set: 1 general failure, 2 usage error (bad flag,
   missing argument), plus tool-specific codes only where a
   script would act differently on them (e.g. 3 = nothing matched,
   when that is not an error). A command that printed an error
   and exited 0 is a bug that poisons every pipeline downstream.
   `--help` and `--version` exit 0.
4. **stdout is data, stderr is talk.** Results the user asked for
   go to stdout; progress, warnings, prompts, and errors go to
   stderr. This one rule makes piping, redirecting, and capturing
   work: `tool list > names.txt` must contain names, not a
   spinner transcript. Progress indicators render only when
   stderr is a terminal. Nothing decorative ever touches stdout.
5. **Machine-readable output is a first-class mode.** Any command
   that lists, shows, or reports offers `--json` (and `--format`
   where csv/tsv genuinely fit). JSON mode: one stable schema,
   field names never renamed casually, no colour, no progress,
   errors as a JSON object on stderr with a stable `code` field.
   Human tables may change layout freely; the JSON schema is a
   contract, versioned like one (rule 14). Never make scripts
   scrape the human table.
6. **Config precedence is stated and predictable.** [Enhancement]
   Highest wins: explicit flag > environment variable > project
   config file > user config file > built-in default. Document
   the order, the file locations, and the env names in help.
   A `--config <path>` flag and a way to print the effective
   config (with secrets masked) end "why did it use that value?"
   debugging. Secrets come from env or a secret store, never
   from a flag value that lands in shell history and process
   lists; see `ship-safely` for the launch side.
7. **Destructive commands preview, then confirm.** Delete,
   overwrite, prune, deploy, send: support `--dry-run` that
   prints exactly what would happen (counts and names, not
   "some files") and changes nothing. Interactive runs ask for
   confirmation naming the target and the count; `--yes` /
   `--force` skips it for scripts, and is required there (rule 9).
   Confirmation default is No; pressing Enter never destroys.
   Where possible prefer undo/trash/soft-delete over hard delete.
8. **Idempotent by default.** Running the same command twice
   leaves the world as running it once did: `init`, `sync`,
   `apply`, `install` converge instead of duplicating or
   erroring on "already exists". Report "already up to date" as
   success (exit 0), not failure. Where true idempotency is
   impossible (sending, charging), accept an idempotency key or
   guard with a recorded operation id; the payment-grade version
   of this rule lives in `payment-idempotency-and-ledger`.
9. **Never prompt where nobody can answer.** Detect a terminal:
   prompt only when stdin and stderr are TTYs. When stdin is a
   pipe, a file, or CI: no prompts, no pager, no colour, no
   spinner — either proceed from flags/config or fail fast with
   the exact flag that would supply the missing answer. A hung
   CI job waiting on invisible input is the worst failure mode
   a CLI has. Also honour a `--non-interactive` / `--yes` path
   explicitly rather than relying on detection alone.
10. **Colour and decoration respect the environment.** Colour
    only when stdout/stderr is a TTY, and never when `NO_COLOR`
    is set, `TERM=dumb`, or `--no-color` is passed; a `--color`
    override may force it for pipes that render ANSI. Colour
    never carries meaning alone: pair it with a word or symbol
    (`ERROR`, `ok`, `warn`) so monochrome logs stay readable.
    Respect terminal width for tables; truncate with a marker,
    never wrap data columns into mush. Unicode symbols need an
    ASCII fallback path for old terminals and log files.
11. **Errors are actionable, not apologetic.** Every error says:
    what failed, the offending value or path, why, and the next
    step — ideally the corrected command. "Invalid input" is
    banned; "`--limit` must be a positive number, got `abc`.
    Try `--limit 50`." is the standard. Unknown flag: suggest
    the nearest real flag ("did you mean `--output`?"). Stack
    traces only behind `--verbose`/`--debug`; the default error
    is for the user, the trace is for the developer. The copy
    discipline matches `ux-microcopy-and-labels`.
12. **Quiet and verbose are dials, not personalities.** Default
    output: the result plus one summary line. `-q`/`--quiet`
    suppresses everything except errors (and data on stdout).
    `-v`/`--verbose` adds steps, timings, and resolved config.
    Scripts get stable silence; humans debugging get the story.
    Never print a banner, logo, or "tip of the day" on every
    run — noise trains users to ignore output, including errors.
13. **Completion and docs are part of the tool.** Ship shell
    completion for bash/zsh/fish (generated from the command
    definitions, including subcommands, flags, and file/path
    completion where arguments are paths), a man page or
    equivalent long-form docs, and `--version` printing a plain
    semver string a script can parse. Examples in docs are
    tested commands, not illustrations; a broken example is a
    bug report waiting to happen.
14. **Version the surface, deprecate in the open.** Semver for
    the tool; flags, exit codes, and JSON fields are the public
    API. Renaming or removing any of them is a major-version
    change. Deprecate first: keep the old flag working, warn on
    stderr naming the replacement and the removal version, for
    at least one minor cycle. [Enhancement] Keep a changelog
    written for users ("`--out` is now `--output`; old name
    works until 3.0"), matching `ship-safely` release practice.
15. **Install is one obvious path per platform.** Package for
    how the audience already installs: a package manager entry,
    a single static binary, or the language ecosystem's tool —
    with checksums/signatures for downloads and an uninstall
    that removes what install added. First run must not require
    editing shell profiles by hand without telling the user
    exactly what changed. Self-update, if offered, is explicit
    (`tool upgrade`), never a surprise download mid-command;
    a "new version available" note goes to stderr, at most
    occasionally, and never in JSON or quiet mode.
16. **Compose with the shell, don't fight it.** Read stdin when
    the input argument is `-` or omitted in a pipe; write
    line-oriented output other tools can consume; handle
    `SIGPIPE` quietly (`tool list | head` exits without a stack
    trace); handle Ctrl-C by stopping work, cleaning temp files,
    and exiting non-zero with a short "interrupted" note.
    Filenames with spaces, leading dashes (`--` separator), and
    non-UTF-8 paths are test cases, not edge-case trivia.

## Checklist

- [ ] Verb subcommands; positionals only for primary input; long flags everywhere
- [ ] `--help` on tool + every subcommand: usage, defaults, examples, exit 0
- [ ] Exit codes documented; failures never exit 0; usage errors distinct
- [ ] stdout = data only; progress/prompts/errors on stderr
- [ ] `--json` on reporting commands; stable schema; JSON errors with codes
- [ ] Config precedence flag > env > project > user > default, documented
- [ ] Destructive commands: `--dry-run` preview, confirm naming target+count
- [ ] Re-running converges; "already done" is success, not an error
- [ ] No prompt/pager/colour/spinner without a TTY; CI fails fast with the fix
- [ ] `NO_COLOR`, `--no-color`, `TERM=dumb` honoured; colour never alone
- [ ] Errors name value, reason, next step; near-miss flag suggestions
- [ ] `-q`/`-v` dials; no banner or tip noise on default runs
- [ ] Shell completion + man/long docs + parseable `--version` shipped
- [ ] Semver; flag/JSON/exit-code changes deprecated before removal
- [ ] One install path per platform; checksums; clean uninstall
- [ ] stdin/`-` input, SIGPIPE, Ctrl-C, spaces and `--` handled

## Anti-patterns

- Friendly interactive tool that hangs CI on an invisible prompt.
- Progress bars, banners, or "Done!" mixed into stdout data.
- Exiting 0 after printing an error; scripts march on into damage.
- Scripts forced to scrape a human table that changes layout.
- `--force` required for normal use, or confirmation defaulting to Yes.
- Renaming a flag or JSON field in a patch release, silently.
- Colour as the only signal; red text that vanishes in log files.
- Error messages that apologise but never say what to do next.

## Verify

1. Help walk: `--help` on the tool and each subcommand shows
   usage, defaults, and runnable examples; every example runs
   as printed against sample data.
2. Pipe test: `tool list > out.txt` and `tool list --json | jq .`
   contain data only; progress and warnings appear on stderr;
   `tool list | head -1` exits cleanly without a trace.
3. CI test: run the main commands with stdin closed and no TTY
   (as CI does); nothing prompts or hangs; missing input fails
   fast naming the flag that supplies it; exit codes checked
   for success, failure, and usage error.
4. Destruction test: `--dry-run` lists exact targets and changes
   nothing (verify by diff); interactive delete asks with target
   and count, Enter means No; `--yes` path works in a script.
5. Repeat test: run init/sync/apply twice; second run reports
   up-to-date, exit 0, no duplicates created.
6. Environment test: `NO_COLOR=1` and `--no-color` produce plain
   output; config precedence proven by setting one value at each
   layer and printing the effective config.

## Source

Owner request (Shahidul, 2026-12-25): non-web gap found by the
Gemini re-audit — SADS covered web, API, mobile, and backend
builds but had no skill for command-line tools, despite the
router already naming a cli-tool archetype (help/sample runs as
its preview). Standards-based [Enhancement] throughout: POSIX
exit-code and stream conventions, the `NO_COLOR` convention,
semver for public surfaces, and established CLI practice
(stdout/stderr separation, TTY detection, dry-run/confirm,
idempotent convergence). No external text copied; no creator
claims attributed.

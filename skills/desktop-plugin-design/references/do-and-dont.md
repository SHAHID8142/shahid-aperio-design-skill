# Reference: Desktop plugin design — what to do, what not to do

How to design this well, and how not to. Read this with
`../SKILL.md`. Owner-requested 2026-12-25 (non-web gap from the
Gemini re-audit); standards-based [Enhancement] throughout —
least privilege, IPC validation, versioned state migration, code
signing, host/marketplace policy compliance. Nothing copied from
an external source.

## 1. Host contract first

**Do:** Pin the host API/SDK version, declare the supported host
range in the manifest, feature-detect optional APIs, and retest
on each new host major before claiming support.

**Don't:** Assume the newest host, or mark a new host version
supported because nothing obviously broke on launch.

**Why:** The host updates on its schedule, not yours. An
undeclared range turns incompatibility into a crash with your
name on it.

## 2. Least-privilege permissions

**Do:** Request only what the current feature uses, in context,
with a plain-words reason. Map every manifest permission to a
named feature; remove unused ones before submission. A denial
degrades one feature with an explanation and a re-enable path.

**Don't:** Ask for broad file/network access on install "for
future features".

**Why:** Broad permissions trigger marketplace scrutiny and
user refusal, and a denied all-or-nothing prompt makes the
whole plugin dead.

## 3. IPC is a trust boundary

**Do:** Validate every message between plugin UI and plugin
logic — shape, types, ranges, authority. Treat document
content, file names, and network data as hostile input.

**Don't:** Eval strings from the document, build shell commands
from document text, or trust the UI side to have checked.

**Why:** A crafted document should not become code execution
because a plugin relayed its text across the boundary unchecked.

## 4. Host UI conventions

**Do:** Use host components, menus, icons, fonts, and theme
tokens; follow light/dark changes live; put commands where host
users look, with shortcuts that do not steal host bindings.
Brand as accent.

**Don't:** Paste a foreign-looking website panel into the host
with its own design system and fixed colours.

**Why:** Users trust what feels native, and the host theme will
change under a hardcoded panel. Foreign UI reads as untrustworthy
and ages badly.

## 5. Lifecycle cleanliness

**Do:** Activate lazily, load heavy code on first real use, and
on unload remove listeners, timers, watchers, temp files, and
injected UI. Keep documents/windows isolated from each other.

**Don't:** Do heavy work at host startup, or leak state from the
first document into every later one.

**Why:** Install cost is paid at every host launch; a slow start
or cross-document leak gets the plugin disabled, however good
the feature.

## 6. State persistence and migration

**Do:** Store settings/data in host-sanctioned storage, version
the schema, migrate forward on load, keep a pre-migration
backup until the new version runs cleanly, and preserve unknown
fields so rollback cannot corrupt newer data.

**Don't:** Store state beside the plugin binary, or drop fields
the current version does not recognise.

**Why:** Updates replace the binary folder; state stored there
is deleted state. Dropped unknown fields turn a downgrade into
data loss.

## 7. Performance inside the host

**Do:** Keep main-thread tasks short, chunk or background heavy
work, show progress with cancel, and measure with the host
profiler on a large real document.

**Don't:** Run a long synchronous loop on the host UI thread
because the test file was small.

**Why:** The user blames the host for freezing, then uninstalls
the plugin. Responsiveness is the host's budget, spent by you.

## 8. Crash isolation and undo

**Do:** Fence exceptions into a plugin-scoped error with a
recovery action; make document mutations transactional and one
named step on the host undo stack.

**Don't:** Let an exception crash the host, half-apply a batch
edit, or write document files directly behind the host's back.

**Why:** Ctrl+Z reversing exactly the plugin's work is the
trust contract. Half-applied edits and bypassed save/undo break
it permanently.

## 9. Offline behaviour

**Do:** Keep core features working with no network; queue or
retry server work quietly; licence checks use grace periods and
cached entitlement; sync state is stated plainly.

**Don't:** Block document work on a request, or lock a paying
user out of their documents because a licence server is
unreachable.

**Why:** Desktop work happens offline. A plugin that stops the
document to phone home is removed at the worst possible moment.

## 10. Updates, signing, marketplace

**Do:** Ship signed packages through the host channel, semver
with a plain changelog, keep the previous version installable,
and re-read current store policies at submission: permission
justification, privacy disclosure, no remote code, honest
listing, approved payment channels.

**Don't:** Ship unsigned side-loaded builds as the main path,
force-update past a host incompatibility, or submit against
last year's remembered rules.

**Why:** Signing and store review are the trust chain users and
hosts rely on. A rejection cycle costs weeks; the policy
checklist costs an hour.

## Bad vs Good

**Bad:** a plugin that treats the host as a web page frame.

```text
manifest: permissions [all files, full network, clipboard]
          host versions: ">= 1.0" (tested on one machine)
panel:    fixed white website UI inside a dark host theme
on load:  scans the whole document synchronously (host freezes 4s)
settings: ./plugin/settings.json beside the binary (wiped on update)
error:    unhandled exception -> host crash dialog, document unsaved
offline:  licence check fails -> panel replaced with "connect to use"
```

**Good:** the same feature as a respectful guest.

```text
manifest: permissions [document read, document write]
          host versions: 24.0-26.x declared, both ends tested
panel:    host components + theme tokens, follows dark/light live
on load:  registers one command; work starts on first click,
          chunked with progress + cancel, main thread stays free
settings: host storage, schema v3, migrates v2 with backup kept
error:    "Batch rename stopped at item 40/120. Nothing changed.
           [Retry] [Details]" — mutation is one undo step
offline:  core rename works; cloud sync queues, state shown plainly
```

## Quick test

Ask: "Install it fresh, deny its permissions, go offline, open
your biggest document, disable and re-enable it, then upgrade
from the previous release." Pass = host stays fast, features
degrade with explanations, document and settings survive every
step. Any freeze, crash, lockout, or lost setting is a guest
who will not be invited back.

---
name: desktop-plugin-design
description: Design desktop plugins that respect the host: permissions, IPC, lifecycle, updates. Use for host-app extensions.
---

# Desktop plugin design

A plugin is a guest in someone else's application: a design tool,
an editor, a DAW, an office suite, a browser-class host. The host
owns the window, the document, the user relationship, and the
crash report. The failure this prevents: an extension that works
on the developer's machine, then breaks on the next host update,
asks for every permission on day one, freezes the host UI while
it thinks, loses user settings on upgrade, and gets pulled from
the marketplace for a rule nobody read. The preview surface for
this archetype is the host surface itself — panel, menu, dialog
as they appear inside the real host, not a standalone mockup.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Building an extension/plugin/add-on for a desktop host app.
- Designing its panel, menus, commands, or settings inside a host.
- Handling host API versions, permissions, or marketplace review.
- Updating, signing, or migrating a shipped plugin's stored state.

**Do NOT use when:** building the standalone desktop app itself,
a mobile app (use `mobile-app-build`), a web page or web app
(use the web skills), or a command-line tool (use
`cli-tool-design`). A browser extension follows the same guest
rules, but its store policies and APIs are their own check.

## Rules

1. **Pin the host contract before building.** Record the host
   API/SDK version targeted, the host versions supported (min
   and max tested), and which APIs are stable vs beta. Declare
   the supported range in the manifest so the host refuses
   incompatible installs instead of crashing. [Enhancement]
   Feature-detect optional APIs at runtime; never assume the
   newest host. When the host ships a new major version, the
   plugin is retested before claiming support — "probably
   works" is how one-star reviews happen.
2. **Least privilege, asked at the moment of need.** Request
   only the permissions the current feature uses: file access,
   network, clipboard, document mutation. Broad permissions
   ("read all files", "full network") trigger marketplace
   scrutiny and user refusal. Ask in context with a plain-words
   reason, the way `permission-prompts` asks on mobile; a
   denied permission degrades one feature with an explanation
   and a path to re-enable, never a dead plugin. Every
   permission in the manifest maps to a named feature; unused
   permissions are removed before submission.
3. **The IPC boundary is a trust boundary.** Most hosts run
   plugin UI and plugin logic in separate processes/contexts
   exchanging messages. Validate every message on both sides:
   shape, types, ranges, and that the sender may ask for this.
   Treat document content, file names, and anything from the
   network as hostile input to that boundary. Never eval
   strings from the document or the network, never build shell
   commands from document text. The hardening mindset matches
   `app-security-hardening`, applied to a smaller surface.
4. **Speak the host's UI language.** Use the host's components,
   menus, icons, fonts, spacing, and theme tokens where the API
   offers them; match its light/dark themes and follow theme
   changes live. A panel that looks like a foreign website
   pasted into the host reads as untrustworthy and ages badly.
   Brand appears as accent, not as a competing design system.
   Commands live where host users look: the host's menu/command
   palette with host-style names and shortcuts that do not
   steal the host's own bindings (see
   `keyboard-and-focus-system` for shortcut discipline).
5. **Lifecycle is load, work, unload — cleanly.** Activation is
   lazy: register commands/panels cheaply, do heavy work on
   first real use, so installing the plugin does not slow host
   startup. On unload/disable/uninstall: remove listeners,
   timers, watchers, temp files, and injected UI; leave the
   document as found. Survive host restart, document switch,
   and multiple windows/documents without leaking state between
   them. A plugin that only works in the first document opened
   is unfinished.
6. **State persists across versions, or migrates.** Settings
   and user data live in the host's sanctioned storage (or the
   OS app-data location the host documents), never beside the
   plugin binary, which updates replace. Version the stored
   schema; on load, migrate old shapes forward and keep a
   backup of the pre-migration copy until the new version has
   run successfully. Downgrade/rollback must not corrupt data
   written by a newer version: unknown fields are preserved,
   not dropped. The migration discipline mirrors
   `database-schema-migrations` at small scale.
7. **The host's responsiveness is your budget.** Plugin code
   runs on the host's main thread more often than anyone wants.
   No long synchronous work there: chunk it, move it to a
   worker/background process the host allows, show progress
   with cancel for anything over a blink, and never block
   typing, scrolling, or saving. [Enhancement] Set a budget
   (e.g. no single main-thread task over ~50ms) and measure
   with the host's profiler on a large real document, not a
   toy file. A plugin that makes the host feel slow gets
   uninstalled, however good its feature is.
8. **Crash isolation: fail inside your fence.** Wrap entry
   points so an exception shows a plugin-scoped error with a
   recovery action, not a host crash or a corrupted document.
   Document mutations are transactional where the host API
   allows: all-or-nothing, and registered with the host's undo
   stack as one named step ("Apply batch rename"), so the
   user's Ctrl+Z undoes the plugin's work exactly. Never write
   the document file directly behind the host's back. Error
   copy follows `error-and-recovery-states`: what happened,
   what was preserved, what to do next.
9. **Offline is a normal state.** Desktop work happens on
   planes, trains, and dead Wi-Fi. Core features work with no
   network; anything needing a server says so plainly, queues
   or retries quietly, and never blocks document work waiting
   on a request. Licence checks, if any, must not lock a
   paying user out of their own documents when offline — grace
   periods, cached entitlement, honest messaging. No silent
   data loss because a sync failed; state the sync state the
   way `state-management` states screen states.
10. **Updates are signed, staged, and reversible.** Ship
    through the host's marketplace/update channel where one
    exists; packages are code-signed with the identity the
    marketplace expects, versioned with semver, and released
    with a plain-words changelog. Auto-update must not change
    behaviour mid-document without notice; breaking changes
    (removed commands, changed shortcuts, migrated settings)
    are called out before install where the channel allows.
    Keep the previous version installable for rollback, and
    never force-update past a host-version incompatibility.
11. **Marketplace rules are requirements, not paperwork.**
    Read the host store's current policies before building:
    permission justification, privacy/data-collection
    disclosure, no remote code execution, no misleading
    name/icon/screenshots, payment only through approved
    channels where required, accessibility expectations.
    Policies change; re-check at submission time, not from
    memory — the same live-check rule as `verification-gates`.
    A rejection cycle costs weeks; the checklist costs an hour.
12. **Privacy: document content is the user's.** Collect the
    minimum telemetry, disclose it in the listing and settings,
    and never send document content, file names, or usage
    detail to a server without explicit opt-in. Logs the user
    can inspect and attach to a bug report beat silent
    phoning-home. If the plugin has accounts or cloud sync,
    deletion/export paths exist and are reachable from inside
    the plugin; align with `privacy-consent`.
13. **Settings live where host users expect.** Prefer the
    host's settings/preferences surface and per-document vs
    global scope the host already models. Defaults work with
    zero configuration; every setting explains itself in one
    line and takes effect immediately or says why not. Settings
    sync/roam only through mechanisms the host sanctions.
    Destructive actions (reset, clear cache, delete data)
    confirm with the target named, per the safety pattern in
    `settings-admin-crud`.
14. **Test inside the real host, on real documents.** Unit
    tests cover logic; acceptance happens loaded in each
    supported host version, on a large messy real document,
    in light and dark themes, at small panel sizes, with the
    network off, and after a disable/re-enable cycle. Test the
    upgrade path: install the previous release, create state,
    upgrade, confirm settings and data survived. [Enhancement]
    Keep a host-version test matrix and record which versions
    were actually run; untested versions are not "supported".

## Checklist

- [ ] Host API version pinned; supported host range declared in manifest
- [ ] Optional APIs feature-detected; new host major retested before claiming
- [ ] Permissions minimal, each mapped to a feature, asked in context
- [ ] Denied permission degrades one feature with explanation, not death
- [ ] IPC messages validated both sides; document/network input untrusted
- [ ] Host components/theme/fonts used; follows light/dark live
- [ ] Commands in host menus/palette; shortcuts don't steal host bindings
- [ ] Lazy activation; unload removes listeners, timers, temp files, UI
- [ ] Multi-document/window safe; no state leaking between documents
- [ ] State in sanctioned storage, schema versioned, migration + backup
- [ ] No long main-thread work; progress + cancel; measured on big document
- [ ] Errors fenced to plugin; mutations transactional + one undo step
- [ ] Core features offline; licence/sync failure never locks user out
- [ ] Signed packages, semver, changelog, rollback version available
- [ ] Marketplace policies read at build and re-checked at submission
- [ ] Telemetry minimal, disclosed, opt-in for anything document-derived
- [ ] Settings in host surface, zero-config defaults, destructive confirms
- [ ] Tested in real host versions, upgrade path, themes, offline

## Anti-patterns

- Requesting every permission on install "for future features".
- Panel styled like a foreign website, ignoring host theme.
- Freezing the host UI during a long synchronous operation.
- Writing document files directly, bypassing host undo/save.
- Settings stored beside the binary, wiped by the next update.
- Claiming support for a new host version never actually run.
- Licence check that locks users out of documents when offline.
- Silent telemetry of document content or file names.

## Verify

1. Fresh-install walk: install into a clean host profile;
   startup time unchanged in feel, commands/panel present,
   first use asks only the permissions that feature needs.
2. Host-matrix run: load in oldest and newest supported host
   versions; core flows pass in both, light and dark themes,
   small panel size; results recorded per version.
3. Abuse run: deny each permission, kill the network, open a
   huge document, disable/re-enable mid-session — plugin
   degrades with explanations, host stays responsive, no
   document corruption, undo reverses plugin mutations.
4. Upgrade run: previous release creates settings/data;
   upgrade in place; state migrated and intact, pre-migration
   backup exists, rollback to previous version still loads.
5. Submission check: manifest permissions each justified,
   privacy disclosure matches actual collection, package
   signed, listing assets honest, current store policies
   re-read and ticked off with evidence.

## Source

Owner request (Shahidul, 2026-12-25): non-web gap found by the
Gemini re-audit — SADS covered web, API, mobile, and backend
builds but had no skill for desktop host plugins, despite the
router already naming a desktop-plugin archetype (host-surface
preview). Standards-based [Enhancement] throughout: least
privilege, IPC/message validation at process boundaries,
versioned state migration, code signing and staged updates,
and host/marketplace policy compliance as published by major
desktop hosts. No external text copied; no creator claims
attributed.

# Changelog

## v1.0.0 — 2026-12-20

The first stable release of **Shahid Aperio Design Skill (`SADS`)**, a modular library of **45 UI/UX agent skills** (1 umbrella router + 44 sub-skills) designed to give AI coding agents concrete, testable interface rules across full web applications.

Built on the open Agent Skills format (`skills/<name>/SKILL.md` with `references/do-and-dont.md` examples) plus an `AGENTS.md` catalog fallback, SADS works across Claude Code, Codex, Cursor, Gemini CLI, Copilot, Windsurf, OpenCode, Hermes, and other skill-aware harnesses without tool-specific lock-in.

### What's Included (45 Skills)

Say `SADS` (or `/SADS`) in your coding agent to invoke the `sads` umbrella router, which selects only the matching sub-skills for your task and reports which ones it applied.

* **Umbrella Router (1):** `sads` (tiered routing across all 44 sub-skills)
* **Tier 1: Foundations (13):** `design-tokens`, `color-system`, `gradient-color`, `font-choice`, `typography-scale`, `icon-system`, `whitespace-proximity`, `alignment-edges`, `rule-of-thirds-layout`, `layout-grid-system`, `mobile-layout`, `app-shell-navigation`, `motion-and-microinteractions`
* **Tier 2: Components & Interactions (19):** `button-rules`, `form-inputs`, `search-bar-obvious`, `command-palette`, `toolbar-choices`, `tree-navigation`, `tabs-and-disclosure`, `modals-and-drawers`, `menus-and-popovers`, `toast-feedback`, `status-badges`, `table-density`, `table-row-actions`, `data-grid-focus`, `honest-charts`, `booking-calendar`, `ai-composer`, `voice-recording`, `media-and-file-upload`
* **Tier 3: Screens, States & Flows (12):** `perceived-performance`, `error-and-recovery-states`, `blank-page`, `filtering-and-pagination`, `form-flows-and-validation`, `dashboard-overview`, `billing-page`, `money-screens`, `share-dialog-safety`, `first-run-onboarding`, `permission-prompts`, `honest-promotions`

### Sources & Quality Gates

* **34 distilled short-form lessons** rewritten from educational reels and shorts (Design Motion, ReUI) into structured checklists and verification steps, with creator attribution logged in `SOURCES.md`.
* **10 owner-curated web standards skills** grounded in WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production frontend patterns (`app-shell-navigation`, `layout-grid-system`, `motion-and-microinteractions`, `modals-and-drawers`, `menus-and-popovers`, `tabs-and-disclosure`, `filtering-and-pagination`, `form-flows-and-validation`, `error-and-recovery-states`, and `media-and-file-upload`).
* **Automated validation:** Every skill folder, cross-reference, and catalog entry is checked via `python3 scripts/check-skills.py`.

### Install

Requires Node.js 22.20 or later:

```bash
# Install all skills globally for detected agents
npx skills add SHAHID8142/shahid-aperio-design-skill -g -y

# Or install into the current project only
npx skills add SHAHID8142/shahid-aperio-design-skill -y
```

---
name: cms-build
description: Build a client-editable CMS on the owner's own hosting — collections, real media uploads (never URL-only fields), global company settings single source of truth, AI copy-prompt copy button, inquiries, auth/roles, drafts, SEO, i18n, backups. Use when a non-technical owner must edit content/products without code or SaaS fees.
---

# CMS build

Tier 3 screen/flow skill. Failure prevented: a "CMS" the owner cannot use — URL-only image fields, unauthenticated/missing uploads, claimed-but-absent security, every-stack promises. Done = non-technical owner, alone, on a phone, adds a product with photo, publishes, sees it live, undoes a mistake.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Owner/client must edit pages, products, packages, posts, or settings
  without touching code.
- Adding an admin panel, collections, media uploads, inquiries inbox,
  or in-context (click-to-edit) editing to an existing site.
- Auditing a generated CMS that "works" but owners cannot use.

**Do NOT use when:** a hosted CMS/SaaS was explicitly chosen and fits
(use its docs), upload-widget craft alone (use
`media-and-file-upload`), general app security alone (use
`app-security-hardening`), build sequencing (use
`chunked-build-workflow`), or store/app release rules (use
`mobile-app-build`). This skill owns the *CMS system*: data model,
admin UX, media, publishing, and proof.

## Rules

1. **Discovery before schema.** Confirm, in plain words, batched once:
   host/deploy target (shared/cPanel, VPS, serverless/edge), database
   available there, media storage that survives deploys, collections
   and their fields, languages, who edits (roles), forms/inquiries,
   SEO needs. [Enhancement] Recommend one stack that fits the host;
   never promise every framework/database — support the chosen one
   completely and say what is untested. Serverless/edge disk is
   ephemeral: local `public/uploads` there loses files; use object
   storage (R2/S3-compatible) or a persistent volume, proven by a
   redeploy test.
2. **Every image/file field is a real upload, never URL-only.** The
   owner has a photo on their phone, not a link. Every `image`,
   `gallery`, and file field renders an uploader: tap/drag-drop,
   progress, preview, replace, remove, alt-text input. Paste-URL may
   exist as a secondary option, never the only path. Field types in
   the schema must all render their real control — an `image` field
   falling through to a text input is a build failure, including
   inside repeaters. [Enhancement] Add a media library picker:
   previously uploaded assets searchable and reusable, with usage
   shown before delete.
3. **Upload pipeline is authenticated and verified, not claimed.**
   Upload endpoint requires a logged-in session with edit permission;
   server checks size cap, extension allowlist, and actual file
   signature (magic bytes), rejects scripts/SVG-with-script unless
   sanitized, renames files (no user-controlled path), stores outside
   executable reach, and records the asset (id, path, mime, size, alt,
   dimensions, uploader, date). Client shows real progress and real
   errors; silent failure is forbidden. Resize/compress and generate
   responsive variants server-side or via CDN; keep the original.
   [Enhancement] Test with a renamed script, an oversized file, and
   an unauthenticated request — all three must be rejected with proof.
4. **Auth and roles are real.** Passwords hashed with a modern KDF
   (argon2/bcrypt), no default/fallback secret in code — missing
   secret fails closed at startup. Sessions expire, cookies are
   httpOnly + Secure + SameSite, login is rate-limited, password
   reset exists. Roles (admin/editor/viewer) are enforced on the
   server per action, not by hiding buttons; a session token must
   carry the user's actual role, never hardcode admin. [Enhancement]
   Audit log: who changed/published/deleted what, when.
5. **Collections are complete CRUD, owner-shaped.** List with search,
   filter, sort, pagination; create/edit with validation that explains
   in plain words; duplicate; archive vs delete (delete asks, soft
   delete with restore window); bulk actions where volume needs them;
   ordering by drag where order matters. Slug auto-generated,
   uniqueness enforced, and editing a published slug creates a
   redirect so old links/SEO do not 404. Required fields enforced on
   server too, not only in the form.
6. **Draft, preview, publish, rollback.** Nothing goes live by
   accident: draft → preview (real page rendering, shareable preview
   link) → publish. Scheduled publish where content is time-based.
   Version history per item with one-click restore. In-context
   click-to-edit is allowed only with the same draft/publish gate —
   live editing straight to production with no undo is forbidden.
   [Enhancement] Autosave drafts; warn on unsaved changes and on two
   editors editing the same item.
7. **Single source of truth, honest sync.** Each item stored once;
   homepage/archive/detail query the same record. After publish,
   caches/revalidation actually run — prove the change is visible on
   every surface, including CDN, within a stated time. Do not claim
   "instant" or "zero cache clearing" without the roundtrip proof.
   Structured columns for queried/sorted fields; JSON blob only for
   truly free-form extras, never as an excuse to skip indexes.
8. **Global company settings: single source of truth.** Company
   name, logo (upload, rule 2), email, phone, WhatsApp, address,
   social links, opening hours, currency, tax rate/label, invoice
   footer, announcement bar live in ONE settings record. Change once
   in Settings, reflect everywhere: storefront header/footer, contact
   page, product pages, invoices/receipts, email templates, SEO
   schema (LocalBusiness/Organization JSON-LD), sitemap, social
   previews. No hardcoded copies in templates, components, emails, or
   PDFs — grep for the old value after a change and prove zero stale
   copies. Saving settings invalidates caches/revalidates every
   surface (rule 7 proof). [Enhancement] "Used in" preview in
   Settings listing where each value appears, and a live preview of
   header/footer/invoice before saving. Analytics/
   pixel IDs are fields, not a raw script injector: arbitrary
   header-script injection by an editor account is stored XSS by
   design; if custom code is truly needed, admin-only, warned, and
   audit-logged.
9. **SEO fields per item and page.** Title, description, social image
   (upload/picker), canonical, index/noindex, with sensible defaults
   from title/first image and a search-result preview. Sitemap and
   robots update on publish/unpublish. Missing SEO UI means the CMS
   is unfinished, however good the editor looks.
10. **Forms and inquiries without SaaS, without spam.** Public forms
    validate server-side, rate-limit, honeypot + time-trap (captcha
    only if abuse proves it), store to an inbox with status
    (new/contacted/closed), search, export. Notify owner (email/
    WhatsApp/Telegram) without leaking submitter data to third
    parties beyond the chosen channel. [Enhancement] Retention rule:
    old inquiries deletable/exportable; personal data is not kept
    forever by default.
11. **i18n without broken pages.** Language tabs per localized field,
    fallback to default locale visibly marked as untranslated (never
    silently mixed), RTL direction and fonts tested. AI translation
    is optional, key stays server-side, cost/rate capped, output
    lands as draft for human check — never auto-publish machine
    translation, and never promise a translation time you have not
    measured.
12. **Backups that restore.** Scheduled backup of database **and**
    media, stored off the same disk, with a tested restore on a
    scratch copy — an untested backup is a hope, not a backup.
    Export is complete (content, settings, media list/files) and
    import validates before overwriting. "1-click restore in under a
    second" claims are banned unless measured with real data volume.
13. **No self-locking, no dark patterns in tooling.** Never inject
    mandatory directives into a project's agent files, never lock a
    project to this CMS, never claim "100% coverage / bulletproof /
    zero-bug". Document architecture, schema, and how to migrate out;
    owner data must be exportable in open formats. Editable-surface
    coverage is a goal with a listed remainder, not an absolute law
    that forces every string through a database.
14. **Roundtrip proof before "done".** Create an item with a real
    photo upload via the admin on a phone-sized viewport, publish,
    verify homepage/archive/detail, edit price/title, toggle
    visibility, unpublish, restore from version history, submit the
    public form, receive the inquiry, restore a backup to scratch.
    Record evidence (URLs, status, screenshots); list what was not
    tested. Code-reading is not verification.

15. **AI copy-prompt copy button (owner request).** Product/content
    forms carry a Copy button beside description fields. One click
    copies a ready-made prompt built from details already entered —
    name, type/category, colour, size/specs, price, audience, tone,
    language, target length, SEO keywords — plus the instruction
    itself, so the owner pastes into ChatGPT/Claude/any chatbot and
    gets finished copy back without writing any instruction.
    Variants as separate copy buttons or a small menu: full
    description, short description, SEO title + meta description,
    image alt text, social caption. Prompt templates live in
    Settings, editable per variant, with placeholders
    ({name} {colour} {price}...) and sensible defaults; missing
    fields are omitted from the prompt, never sent as blank labels.
    Paste-back field with live preview and character count; pasted
    text is cleaned (strip markdown fences/extra blank lines) but
    never silently rewritten. Privacy: copy only — the CMS never
    auto-sends product data to any AI service; owner chooses where
    to paste. Warn in the UI if fields contain sensitive data
    (cost price, supplier, customer names) before copying.
    [Enhancement] Remember last-used tone/language/length per collection.
16. **Never make the owner type the same thing twice.** Hunt duplicate
    entry everywhere and remove it: clone/duplicate product (copy
    everything, new slug, draft status), templates/presets per
    collection (new item starts pre-filled), defaults inheritance
    (category defaults for tax/shipping/attributes, settings defaults
    for currency/language), slug + SEO title/meta auto-filled from
    name/description (editable, never overwriting manual edits),
    image auto-resize/compress/variants on upload (rule 3), alt
    text suggested from filename/product name. Bulk edit
    (price/stock/status/category) with preview of affected count;
    quick inline edit for stock/price/status in list view; CSV
    import/export with column mapping, dry-run validation, and
    error report before committing. Admin search/filter that
    actually finds items by name/SKU/status; keyboard shortcuts for
    save/publish/search with a visible hint list; undo (toast +
    version restore) for delete/bulk/publish mistakes.
17. **Simplify ruthlessly, measure in owner minutes.** Every admin
    screen judged by: can the owner add a product with photo,
    description (rule 15), price, stock, publish — on a phone, in
    under two minutes, without asking anyone? Fields grouped by
    job, advanced/rare fields collapsed, plain-word labels in the
    owner's language, required fields minimal (name + price + photo
    is enough to save a draft). [Enhancement] "Missing essentials"
    checklist per item (no photo, no description, no SEO, zero
    stock) so incompleteness is visible, not discovered by
    customers.

## Checklist

- [ ] Host/database/storage confirmed; storage survives redeploy (proven)
- [ ] Every image/gallery/file field uploads for real; no URL-only fields
- [ ] Upload endpoint authenticated; type/size/signature checks proven
- [ ] Media library: picker, alt text, replace/remove, usage before delete
- [ ] Auth: hashed passwords, expiring sessions, roles enforced server-side
- [ ] CRUD complete: search/filter/sort, validation, duplicate, soft delete
- [ ] Slug uniqueness + redirects on rename
- [ ] Draft/preview/publish/rollback; no direct-to-live editing
- [ ] Global settings single source (grep-proven); AI copy-prompt button (copy-only); no duplicate entry (clone/templates/bulk/CSV/undo)
- [ ] SEO fields + sitemap/robots on publish
- [ ] Inquiries: spam defence, inbox, notification, export, retention
- [ ] i18n fallback marked; AI translation draft-only, key server-side
- [ ] Backup includes media; restore tested on scratch
- [ ] Roundtrip proof recorded; untested list honest

## Anti-patterns

- URL-only image field: owner must paste a link for a photo sitting on their phone.
- Upload endpoint unauthenticated, or extension-only checks that accept a renamed script.
- Direct-to-live editing with no draft, preview, or rollback; slug rename leaving a 404, no redirect.
- Company phone and logo hard-coded into every template instead of one global settings record.
- Backup of the database only, media missing, restore never tested; owner re-typing the same product data.

## Verify

1. As the owner (not admin superuser), on a 375px viewport, add a product with a phone photo using only upload (no URL), publish, and see it on homepage, archive, and detail.
2. Attack the upload: unauthenticated POST, renamed script, oversized file, path-traversal filename — all rejected; legit image gets variants, alt text, and a media-library record.
3. Rename a published slug: old URL redirects, sitemap updates, no 404.
4. Edit as editor role: settings/script/backup actions denied by the server, not just hidden; audit log shows the attempts/changes.
5. [Enhancement] Restore the latest backup (DB + media) into a
   scratch environment and render three pages from it.
6. Change company phone/logo in Settings once: header, footer,
   contact, invoice, email template, and schema all show the new
   value; grep finds no old value anywhere.
7. Fill only name/colour/price, click Copy prompt, paste into a
   chatbot: usable description returns with no extra instruction;
   paste back, preview, publish. Confirm no network call sent the
   data anywhere from the CMS.

## Source

Merged and improved from owner's own repo
[SHAHID8142/sps-cms](https://github.com/SHAHID8142/sps-cms) (MIT,
v2.3.0), audited 2026-12-25 at owner's request. Kept: discovery
grill, dual visual-editor + collections model, global settings,
inquiries inbox, single-source-of-truth, roundtrip gate. Fixed:
URL-only image fields (schema image/gallery types fell through to
text inputs; visual inspector offered link paste), unauthenticated
upload endpoint with no type/size checks despite security claims,
drag-drop claimed but not implemented, no progress/error/alt/media
library, hardcoded admin role, non-expiring sessions, fallback
secret, raw tracking-script injector, missing SEO UI, untested
backup/restore and sync/translation claims, every-stack promises,
self-locking project directives. Owner additions 2026-12-25:
AI copy-prompt copy button, global company settings single source
of truth, no-duplicate-entry simplification. Rewritten in own
words; added specifics marked [Enhancement].

# CMS build — do and don't

## Rules

**Do:** Give every image/file field a real uploader: tap or drag-drop,
progress, preview, replace, remove, alt text, media-library picker.
**Don't:** Offer a URL/link text box as the way to add a photo.
**Why:** The owner has the photo on their phone; they have no link to
paste. URL-only fields make the CMS unusable for its actual user.

**Do:** Render every schema field type with its real control, including
inside repeaters, and test each type once.
**Don't:** Let unknown/image/gallery types fall through to a plain text
input.
**Why:** Silent fallthrough is how "image field" becomes "type a link"
without anyone deciding it.

**Do:** Authenticate uploads and verify size, extension, and file
signature on the server; rename files; record the asset.
**Don't:** Ship an open upload endpoint and describe it as a security
guard in the docs.
**Why:** An unauthenticated upload to a public folder is remote code
execution waiting for a filename; claims must match code.

**Do:** Choose storage that survives the host: object storage on
serverless/edge, persistent disk only where disk persists, proven by
redeploy.
**Don't:** Write to `public/uploads` everywhere and call it universal.
**Why:** Ephemeral filesystems delete owner photos on the next deploy,
silently.

**Do:** Hash passwords, expire sessions, enforce roles on the server,
fail closed when secrets are missing.
**Don't:** Hardcode admin role into every token or fall back to a
built-in secret.
**Why:** Hidden buttons are not permissions; a known fallback secret
signs valid sessions for anyone who read the template.

**Do:** Draft → preview → publish, with version history and restore,
including for in-context click-to-edit.
**Don't:** Edit production live with no undo because it demos well.
**Why:** Owners make typos at midnight; rollback is the difference
between a CMS and a liability.

**Do:** Auto-slug with uniqueness, and redirect when a published slug
changes; update sitemap on publish/unpublish.
**Don't:** Let renames 404 old links and search results.
**Why:** Broken URLs destroy client trust and SEO the CMS was bought
to protect.

**Do:** Settings fields for analytics IDs; custom code admin-only,
warned, audit-logged.
**Don't:** Give editor accounts a raw header-script injector.
**Why:** That is stored XSS as a feature; one compromised editor owns
every visitor.

**Do:** Spam-defend forms (rate limit, honeypot), inbox with status,
notify, export, retention rule.
**Don't:** Store every inquiry forever with no validation because the
form is "self-contained".
**Why:** Public endpoints collect bots and personal data; both need a
plan.

**Do:** Mark untranslated fallbacks, land AI translation as draft,
keep keys server-side with cost caps.
**Don't:** Auto-publish machine translation or promise millisecond
sync unmeasured.
**Why:** Wrong prices/dates in another language are the owner's
reputation, not the model's.

**Do:** Back up database and media off-disk; test restore on scratch.
**Don't:** Offer a JSON download and call it a backup system.
**Why:** Content without its images, restored never, is a hope.

**Do:** Support the chosen stack completely; document migration out;
keep data exportable.
**Don't:** Promise every framework/database, inject lock directives
into project agent files, or claim 100%/bulletproof/zero-bug.
**Why:** Overclaiming is how owners discover limits in production;
lock-in tooling serves the tool, not the owner.

**Do:** One Copy button that copies a complete prompt (entered
details + instruction) for description/SEO/alt/social variants;
templates editable in Settings; paste-back with preview.
**Don't:** Auto-send product data to an AI API, or make the owner
write the instruction themselves each time.
**Why:** Owner already entered the facts; re-typing them into a
chatbot is duplicate work, and silent sending leaks business data
(cost price, supplier) to a third party they never chose.

**Do:** Company name/logo/email/phone/WhatsApp/address/hours/
currency/tax in one settings record, consumed by storefront,
invoice, email, and schema; prove with grep after a change.
**Don't:** Hardcode company info in footer, invoice template, and
contact page separately.
**Why:** Three copies means two stale phone numbers after the next
change; customers call the dead one.

**Do:** Clone product, templates/presets, category/settings
defaults, auto slug/SEO, bulk and quick inline edit, CSV with
dry-run, undo.
**Don't:** Make the owner re-enter identical attributes, prices,
and descriptions item by item.
**Why:** Duplicate entry is where CMS time and typos come from;
the machine should remember, the owner should decide.

## Bad vs Good

Bad: product form whose photo field is a text box.

```html
<label>Featured Image</label>
<input type="text" placeholder="https://... or /uploads/...">
```

Good: uploader with progress, preview, alt text, library picker;
URL paste only as a secondary option.

```html
<div class="media-field">
  <button type="button">Upload photo</button>
  <button type="button">Choose from library</button>
  <!-- drag-drop zone, progress bar, preview with Replace / Remove -->
  <label>Alt text <input name="alt" required></label>
</div>
```

Bad: open upload endpoint trusting the filename.

```ts
const ext = path.extname(file.name);
fs.writeFileSync(`public/uploads/${Date.now()}-${name}${ext}`, buffer);
```

Good: session + role check, size cap, signature check, generated
name, asset record, honest error.

```ts
const user = requireRole(request, 'editor');
if (file.size > MAX) return error(413, 'Photo is over 10MB');
if (!sniffImage(await file.arrayBuffer())) return error(415, 'Not an image');
const key = `media/${crypto.randomUUID()}.webp`;
await storage.put(key, variants); await db.media.insert({ key, alt, by: user.id });
```

Bad: description field with no help; owner opens chatbot, retypes
name/colour/price, writes instruction, copies back.

Good: one click copies the whole prompt.

```text
Write a product description in Bengali, friendly tone, 80-100 words.
Product: {name}, Type: {type}, Colour: {colour}, Size: {size},
Price: {price}. Audience: {audience}. Include keywords: {keywords}.
No markdown, plain paragraphs only.
```

## Quick test

Hand the admin to a non-technical person on a phone: add a product
with a photo, publish, find it live, fix a typo, unpublish. If they
ask "where do I get the link for my photo?", the CMS has failed,
however complete the feature list looks.

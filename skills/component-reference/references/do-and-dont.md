# Component reference — do and don't

**Do:** Study a mature reference first (method for any component; code below is one illustration, not a priority or default)., extract its aspect checklist,
then rebuild the concept in project tokens.

```tsx
// Any action component: aspects adopted from reference study, project skin
<button
  className="btn btn-primary"          // project tokens only
  disabled={pending || !inStock}        // disabled + loading lock
  aria-busy={pending}
  onClick={submitOnce}                     // guard: double-fire impossible
>
  {pending ? <Spinner aria-hidden /> : null}
  {pending ? "Processing…" : label}
</button>
{!inStock && <p className="hint">Out of stock — join the waitlist.</p>}
```

**Don't:** Build from scratch as a styled rectangle, or paste a library
button with its own colours, radius, and font.

```tsx
// Scratch: no loading, no disabled reason, double-click double-orders
<div onClick={submit} style={{ background: "#635bff", borderRadius: 4 }}>
  Submit
</div>
// Paste: foreign principles, hard-coded values, unknown licence
<button className="MuiButton-root MuiButton-contained">Submit</button>
```

**Why:** The visible rectangle is 10% of a component. States, keyboard,
focus, double-fire safety, and disabled reasons are the other 90%, and
mature libraries have already enumerated them. Reference study imports
that enumeration; adaptation keeps the project's design principles.

## Bad vs Good

### Extract aspects, not code

**Do:** List every aspect the reference handles (states, keyboard,
ARIA, overflow, RTL, reduced motion, theming) and decide needed /
not-needed per aspect before writing code.

**Don't:** Copy the file, then delete parts you don't understand, or
reimplement only the parts you happened to notice.

**Why:** Deleting from a copy leaves dead code and broken behaviour;
noticing-only reimplementation is scratch building with extra steps.
The checklist is the transferable value.

## Adapt the motive, keep project principles

**Do:** Take behaviour/anatomy from the reference; take every visual
value from project tokens (colour, radius, spacing, type, motion).

**Don't:** Let pasted shadows, radii, spacing scales, or fonts ride
along because "that's how the library looks."

**Why:** Each design system encodes different principles. A foreign
component reads as a mistake on every screen it touches, and its
hard-coded values escape token changes (accent colour changes, dark
mode) later.

## Licence before copy

**Do:** Open the repository licence this session. MIT/Apache/BSD:
copy with attribution kept. Record reference + licence in the log.

**Don't:** Assume "open source" means free to copy, strip notices, or
copy GPL/no-licence code into a client project.

**Why:** Licence mistakes are legal risk transferred to the owner, who
cannot see them in the UI. Concept reimplementation is always safe;
code copying is conditional.

## One component ≠ one library

**Do:** Prefer existing project component, then headless primitive
(Radix/Headless UI) styled with project tokens, then copy-in single
component. Full library only as a deliberate system adoption.

**Don't:** Install MUI/Ant/Chakra to obtain one button, menu, or
dialog.

**Why:** A library import brings bundle weight, its design principles,
and an upgrade burden forever — for one component. Headless primitives
give the behaviour aspects without the skin.

## Project consistency beats reference fidelity

**Do:** Match existing project components' states, sizes, and tokens;
use the reference only to fill aspect gaps. Note deviations where
SADS rules are stricter than the reference (44px targets, visible
focus, non-colour error).

**Don't:** Restyle the whole system toward the reference, or import
the reference's weak defaults (tiny targets, invisible focus).

**Why:** Users learn one system per product. The reference is a floor
for completeness, not a new design direction.

## Quick test

Pick the component. Can you name: the reference checked, three aspects
it taught you that scratch building would have missed, the licence if
anything was copied, and show zero hard-coded visual values? If any
answer is missing, the component was built blind — redo the study.

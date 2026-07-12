# Scout Out — Brand Guide (Field Notes)

Decided 2026-07-11: **Field Notes visuals, warm first-person voice, AI-transparent.**
Full persona exploration with mockups: see the "Brand Persona Options" artifact
(link in project docs) — this file is the working reference.

## The idea

Your city is territory to explore. Scout Out's **AI Scout** reads every event
listing from sources locals trust and sends members a short weekly field report
of what's actually worth their evening. *We scout the sources so you can get out.*

## Voice

Warm, first-person, specific. A field guide written by a scout who likes you.

**The scout is an AI, and we say so.** This is a hard rule, not a disclaimer —
the honesty is the value prop: "I read 412 listings this week; three made the cut"
is a claim only an AI can make.

- ✅ "Your AI Scout read every listing in Minneapolis this week."
- ✅ "Scouted by AI. Chosen for you."
- ✅ Attribute social proof: "regulars call it the best patio on the river",
  "the listing calls it a listening room that takes it seriously."
- ❌ "Our scouts were out all weekend." (implies humans)
- ❌ "I went last Tuesday and loved it." (invented firsthand experience)
- ❌ Corporate jargon, exclamation-point hype, "utilize."

Recurring voice elements: events are **finds**, numbered; each carries a
**"WORTH IT —"** one-liner; emails are **Field Notes № N**; cities are
**territories** ("First territory: Minneapolis"); sign-off **"— your AI Scout"**;
weekly emails open with conditions ("Conditions: perfect patio weather").

## Palette

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F4EFE2` | Backgrounds |
| `paper-deep` | `#EAE2CD` | Muted panels, secondary surfaces |
| `pine` | `#2E3A2C` | Headlines, dark sections, primary buttons |
| `pine-deep` | `#232B20` | Body text, hover states |
| `marigold` | `#E0A426` | Badges, numbered finds, accents |
| `clay` | `#B5502A` | Stamps, links, CTA buttons, "WORTH IT" |
| `clay-deep` | `#9A431F` | Clay hover |
| `ink-soft` | `#6B7160` | Secondary text |
| `trail` | `#D8CEB4` | Borders, dividers |

Defined in `src/app/globals.css`. Email-safe copies exported from
`src/lib/mailgun/template.ts` (PAPER/PINE/MARIGOLD/CLAY/INK_SOFT).

## Type

- **Display** (`.display`): Oswald, bold, UPPERCASE, tight leading — WPA
  park-poster headlines. Web: `--font-oswald`. Email fallback: bold Helvetica caps.
- **Notes** (`.notes`): Lora — bookish serif for field-note passages and
  editorial asides. Email fallback: Georgia.
- **UI**: Plus Jakarta Sans for controls, labels, metadata.

## Graphic elements

Stamp badges (2px border, slight rotation: "SCOUTED & VERIFIED · BY AI"),
topographic contour lines (subtle, `trail` color), marigold diamond dividers,
numbered circular trail-marker badges, double-rule mastheads. Compass mark in
`src/app/icon.svg`.

## Growth vocabulary

City launches are **new territories**. Waitlist joins are **starting to scout**.
Referrals: forward the field notes.

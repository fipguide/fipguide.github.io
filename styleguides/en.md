## Purpose

A practical guide for consistent English texts: hyphenation, dashes, gender-neutral wording, spacing (e.g. currency), list punctuation and technical notes for editors.

**Standard:** British English (e.g. "travelling", "organise", "colour")
**Tone:** friendly and factual, official in appearance but clearly a community project

## Core principles

1. **Readability** before stylistic flourish
2. **Consistency** across all publications
3. **Accessibility** in mind (check screen reader compatibility)

## 1. Tone and address

**Attitude:** Friendly and factual. The guide should appear reliable and official, but clearly come from a community, for the community.

- Address the reader directly with "you", in running text as well as in notes ("You can buy the ticket at the counter")
- Plain English: short sentences, active voice, no jargon
- Contractions ("don't", "it's") are allowed
- Clearly mark unconfirmed information ("We assume …", "has not yet been officially confirmed")
- No exclamation marks, no colloquial language

## 2. Gender-neutral language

**Standard:** neutral wording

- `staff`, `employees`, `travellers`, `passengers`, `holders`
- Singular "they" where a pronoun is needed

**Rules:**

- No "he/she", "s/he" or "(s)he"
- Prefer the role over the person ("staff" instead of "railwaymen")

## 3. Terminology and spelling

- Always use terms and headings in line with `translation.yaml`
- Operator and product names in their original spelling (`ŽRS`, `Navigo Easy`, `OV-pas`)
- Train categories in backticks: `ICE`, `RER`
- Capitalise "FIP" product names consistently: `FIP Coupon`, `FIP 50 Ticket`, `FIP Card`

### Glossary

- Use "FIP Coupon" instead of "FIP free travel"
- Use "Motorail train" instead of "car train"
- Use "Regular price" instead of "adult fare"

## 4. Headings and structure

- Headings in sentence case, no full stop
- Level 2 for main sections, level 3 for subsections, do not skip levels
- Order and titles of sections follow the archetype of the page
- Use highlight boxes sparingly: `warning` for restrictions, `important` for key notes, `tip` for recommendations

## 5. Lists

- Headings: no full stop
- Keyword lists: no full stop at the end
- Sentence lists: end each item with a full stop
- Consistency: one form within a list

## 6. Links, sources and footnotes

- Link text describes the destination ("ŽRS discount overview"), never "here" or "link"
- Sources as a footnote directly after the punctuation: `…suspended.[^1]`
- Footnote text: `Publisher: Title`
- Internal links relative (`/operator/zrs`), external links with the full URL

## 7. Abbreviations and "e.g."

- Write "e.g." and "i.e." with full stops, followed by a comma: `e.g. Paris, Lyon`; prefer "for example" in running text
- No full stop after abbreviations made up of capitals (`FIP`, `SNCF`, `DB`)
- Use "etc." sparingly; do not combine it with "e.g."

## 8. Numbers, currency, units

- Currency symbol before the amount, no space: `€3.20`, `€10`
- Decimal point, comma as thousands separator: `3.20`, `1,000`
- Percent: no space: `50%`
- Space between number and unit: `50 km` (non-breaking space U+00A0)
- Number ranges: en dash without spaces: `10–20`
- Numbers one to nine in words in running text, from 10 as digits; always digits with units, prices and times

## 9. Dates and times

- Date: `3 September 2026` (no comma, no ordinal suffix); in tables `3 Sep 2026`
- Time: 24-hour clock with a colon: `14:30`
- Timetable change: `timetable change 2026/2027`
- Periods: en dash without spaces: `Mon–Fri`, `2026–2027`

## 10. Hyphens and compounds

**Rule:** Use a hyphen only where it avoids ambiguity or forms a compound modifier before a noun. No hyphen for noun compounds that are established as two words.

**Examples:**

- `FIP Coupon`, `FIP 50 Ticket` (no hyphen, product names)
- `DB staff` (not "DB-staff")
- `a high-speed train`, `a half-price ticket` (compound modifier before a noun)
- `The ticket is half price.` (no hyphen after the noun)

**Note:** Use a non-breaking hyphen (U+2011) in the CMS to avoid line breaks in terms such as `OV‑pas`.

## 11. Dashes: hyphen vs. en dash

| Dash           | Character | Unicode | Use                    | Example                              |
| -------------- | --------- | ------- | ---------------------- | ------------------------------------ |
| Hyphen         | `-`       | U+002D  | Compounds              | `e-mail`, `high-speed`               |
| En dash        | `–`       | U+2013  | Ranges and connections | `1999–2005`, `Hamburg–Berlin`        |
| Spaced en dash | `–`       | U+2013  | Parenthetical remarks  | "The project – an aside – continues" |

**Note:** Em dash (—) is not used. In British English, a spaced en dash is the standard for asides.

## 12. Quotation marks and apostrophes

- Quotation marks: single ‘…’ (U+2018 / U+2019), nested double “…”
- No straight quotation marks `"` or `'` in running text
- Apostrophe: typographic ’ (U+2019)
- Product and foreign-language names in italics (`_Navigo Easy_`) or unchanged

## 13. Punctuation and spacing

- Hyphens: no spaces before or after
- Asides: spaced en dash (`text – aside – text`)
- Serial comma: omitted (`A, B and C`)
- One space after a full stop

## 14. Technical notes

- Non-breaking space: U+00A0 — HTML: `&nbsp;`
- Non-breaking spaces for `FIP 50`, number + unit and currency codes (`50 km`, `CHF 5`) are inserted automatically by `layouts/_partials/content.html`; a normal space is enough in Markdown
- Non-breaking hyphen: U+2011 — prevents a line break at the hyphen
- En dash: U+2013 — for ranges and asides
- CMS: provide templates with NBSP and non-breaking hyphens; check the Unicode characters
- Accessibility: test with screen readers

## 15. Examples: before → after

| Before      | After      |
| ----------- | ---------- |
| DB-staff    | DB staff   |
| 1999 - 2005 | 1999–2005  |
| 10 €        | €10        |
| 50 %        | 50%        |
| travelers   | travellers |

## 16. Quick reference

| Rule             | Example            |
| ---------------- | ------------------ |
| Spelling         | `travellers`       |
| Gender (neutral) | `staff`            |
| Currency         | `€3.20`            |
| Percent          | `50%`              |
| Date             | `3 September 2026` |
| Time             | `14:30`            |
| Number range     | `10–20`            |
| Quotation marks  | ‘single’           |

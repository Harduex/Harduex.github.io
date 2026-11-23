---
name: export-portfolio
description: Use when asked to export or back up a portfolio website into a consistent Markdown snapshot for notes, reuse, or rebuilding. Captures the hydrated page; does not redesign the website or generate a tailored CV.
---

# Export Portfolio

Create a faithful content snapshot of a rendered portfolio using the fixed
[version 1 template](assets/snapshot.md). Read that file for every export.
The template defines the output contract; website layout does not.

## Adapt to the source

Treat source headings, routes, DOM structure, CSS classes, frameworks, and content
types as unknown on every run. Discover the current entry point and actual page
structure; do not require selectors or section names from an earlier snapshot.
The fixed report headings are destinations, not names the website must contain.
Map content by its meaning, retaining each original section name in Coverage.
Profile can describe a person, studio, team, or brand; preserve the displayed
identity without inventing a person or a career history.

## Capture

1. Use the requested page. For a repository's current state, serve the local
   checkout with its existing development command or a temporary local HTTP
   server; include uncommitted changes. Use a published URL when requested.
2. Discover an available browser capability and read its operating instructions.
   Render the page with its own JavaScript. Wait for actual content readiness:
   inspect the dynamic content that actually exists, scroll through lazy
   content, and inspect tabs, carousels, pagination, and content disclosures.
   Age and duration labels are examples, not required readiness checks. A load event alone
   does not prove asynchronous content is ready. Do not trigger contact,
   purchase, sign-in, or other external actions.
3. Inventory every content section and its entries, text, links, and media.
   Inspect the rendered DOM as well as the visible page when necessary.
   Include offscreen content; exclude navigation duplicates, decorative UI,
   scripts, forms, and action buttons. Retain unique content links from
   navigation, such as a blog link, in Profile's Links field.
   Preserve headingless content too: map clear introductory prose to About;
   otherwise use "Untitled section 1", "Untitled section 2", etc. in Additional
   Content, in document order. Never invent a descriptive source heading.
4. Record the actual source URL, capture time with timezone, and whether the
   source is a local checkout or published page. For a multi-page portfolio,
   include linked portfolio detail pages needed to preserve its entries;
   list inspected URLs in Export Notes. Do not crawl unrelated linked sites.
   Record unloaded, inaccessible, or unbounded content as a limitation; do not
   claim complete coverage of an infinite feed. For canvas, SVG, and embedded
   work, inspect readable text, accessible descriptions, captions, and exposed
   references. Do not infer facts from unreadable artwork or decoration.

When browser access or hydration is blocked, report the blocker instead of
calling raw HTML a hydrated backup. Offer a partial snapshot only with explicit
limitations and Status: partial; never silently substitute source placeholders.
Do not install project dependencies or change the website to perform an export.

## Fixed output contract

- Copy assets/snapshot.md and fill it. Keep its H1, H2 headings, section order,
  metadata keys, Profile fields, and Export Notes fields unchanged.
- Format stays portfolio-md/v1. Change the contract only when the user requests
  a format revision; record any revision explicitly.
- Retain every section, even when absent on the website. For an absent section,
  write exactly "Not listed." For content that could not be inspected, write
  "Not observable." and explain the limitation in Export Notes.
- Replace placeholders; do not emit angle-bracket placeholders or instructional
  text. Preserve source order within each fixed section. Map equivalent source
  headings by meaning, without renaming the fixed headings.
- Preserve wording, spelling, dates, numbers, qualifications, and factual
  distinctions. Normalize whitespace and HTML formatting only. Capture rendered
  age and durations as observed; do not recalculate them or infer missing facts.
  Mark missing entry fields "Not listed." An active role's "Present" stays
  "Present"; the capture timestamp dates the snapshot.
- Use the entry layouts below. H3 titles may vary with source content; H2
  headings never do. Preserve source body text below each entry's fixed fields.
  Use nested lists for source lists; do not promote them to new H2 headings.
  Preserve code samples as fenced code, including literal Markdown headings
  or HTML inside them. Keep meaningful source subheadings at H4 or deeper.
- Put content with no existing category under Additional Content, using the
  original heading as H3. This preserves new sections without changing v1.
- Write normal Markdown links with absolute URLs. Include content images as
  links, not embedded files, preserving their source alt text when available.
  Resolve relative assets against a verified public site base (for example its
  canonical URL), even for local captures; otherwise use the actual source base
  and note the limitation. Do not invent image descriptions or link targets.
  Preserve audio, video, embeds, model files, and document downloads as links
  in their owning entry or source section. Put project audio/video/downloads
  in Links and image/poster references in Images. Retain source labels; use a
  neutral media-type label for unlabeled references. An image-only or media-only
  project remains an entry even when it has no description, dates, or technologies.
- Save UTF-8 as portfolio-YYYY-MM-DD.md in the requested location, or the working
  directory by default. Use the capture's date. If that file exists, use
  portfolio-YYYY-MM-DD-HHMMSS.md instead; do not replace an earlier backup.

### Entry layouts

About: source paragraphs.

Bio and Contact: "- **Source field label:** value" for each source field.
Keep unlabeled source prose as paragraphs after the fields.

Technical Skills, Cross-Functional Skills, and Personal Skills: one
"### Source group or skill name" per group, followed by its source text or list.
For ungrouped skills, use "### General".

Work Experience: one H3 role title per entry, then these bullet fields in order:
Organization, Period, Links. Follow with the original description and achievements.

Education: one H3 program or qualification title per entry, then these bullet
fields in order: Institution, Period, Links. Follow with the original description.
Keep distinct institutions and their dates distinguishable.

Professional Certificates: one H3 certificate title per entry, then these bullet
fields in order: Issuer, Date, Links. Follow with the original description.

Portfolio: one H3 project or portfolio category title per entry, then these bullet
fields in order: Period, Technologies, Links, Images. Follow with the original
description. Use only explicitly listed technologies; preserve category links
when the site links to a gallery rather than individual projects.
This includes art, music, installations, writing, and other work, regardless of
the site's section names. For an untitled work, use "Untitled entry 1", etc.,
in source order and record that the title is an export label in Coverage.

Additional Content: one H3 original heading per uncategorized section, followed
by its source content and links.

Every bullet field above uses "- **Label:** value". Multiple links in a field
are separated by " | ". Empty fields remain "Not listed." Repeated entries
follow source order; do not synthesize an entry for an absent section.


### Category mapping

Classify explicitly technical software/engineering groups as Technical Skills,
creative or other professional disciplines as Cross-Functional Skills, and soft
skills as Personal Skills. Preserve group names verbatim. For ambiguous groups,
retain the source's own category; use Additional Content when no category fits.
Keep entry titles verbatim, including qualifications such as "Course".

## Verify before delivery

Compare the snapshot against the hydrated page, section by section. Check names,
dates, age, durations, entry counts, URLs, Unicode, and image references. Map every
inventoried source section to an output section in Export Notes' Coverage field.
Keep an explanation for anything inaccessible or excluded beyond decorative UI.
Confirm the exact H2 sequence against the template, fixed metadata/entry fields,
no unfilled placeholders, and explicit absent sections. Check that every source
heading, headingless region, entry, and meaningful media reference is accounted
for; a taxonomy mismatch belongs in Additional Content, not in an omission.
Mark Status complete
only when every content section was inspected and preserved; otherwise partial.

Run the bundled standard-library validator before delivery:
`python <skill-directory>/scripts/validate_snapshot.py <snapshot-path>`
Fix any reported structural errors and rerun. The validator checks structure,
not factual fidelity; the browser comparison above remains required.

Return the file link and a short verification statement. Image URLs preserve
references, not offline media. No website edits, publishing, or dependency setup
are part of this skill.

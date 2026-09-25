# Contributing to the wiki

The wiki is **edited by repo collaborators only** — there's no public editing. That's not a wall, it's a quality bar: every page here runs its examples and checks its links before it ships. If you're a collaborator, this page is how to write a page that fits. If you're not, the door is still open: [open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues) with your proposal (see the last section).

## The style rules (all pages, no exceptions)

1. **Canadian grade-7 reading level.** Short sentences. Everyday words. Contractions. Canadian spelling (colour, centre). Explain to a smart twelve-year-old, not a manual. Read your page out loud; any sentence you trip on gets split.
2. **Teach the why.** Every page answers what it is, what it's for, why this over the alternatives, and what the symbols mean — not just keystrokes.
3. **Every code block is a complete, runnable script.** No fragments. Every `.ddn` block must pass `check` **and** `render` with the repo CLI before commit:
   ```
   node notation/cli/cli.js check your-snippet.ddn
   node notation/cli/cli.js render your-snippet.ddn --out /tmp/out.svg
   ```
   Keep the sources in `wiki/snippets/` with clear names.
4. **Show the result as an SVG** (the site's pre-rendered gallery plates preferred) and link **"Try it" to the live tool** (`tools/index.html?src=…&mode=explore`) — never to a file download. Verify every URL returns 200 and exists in the repo's `website/examples` or `website/gallery`.
5. **Jargon links to the [Glossary](Glossary)** on first use. Add the term if it's missing.
6. **Date and version every page**: it ends with `Applies to DDN 0.7.x.`
7. **Screenshots come from the current release**, taken against the live site with `&worker=off` pinned (the documented synchronous fallback — headless captures can race the render worker; the picture is identical either way). *View every screenshot* before committing it. Annotate with numbered callouts matching a legend in the page. Re-shooting wiki images is part of the release checklist.

## The page skeletons

**Diagram-type pages** follow the six-part teaching skeleton, in this order:

1. **What it is** — friendly paragraph + SVG right at the top.
2. **What it's for** — the job, in real terms.
3. **Why this one and not another one** — honest comparisons, linked to sibling pages.
4. **Example use cases** — real situations, linked to runnable examples.
5. **Meet the symbols** — one by one, each with the *reason* it looks that way.
6. **Make it yourself** — the smallest complete script, a Try-it link, 2–3 gentle next steps, then 3–5 common mistakes.

End with **More like this** (sibling pages) and the version line. The Phase A pages — [Diagrams-ERD](Diagrams-ERD), [Diagrams-Flowcharts](Diagrams-Flowcharts), [Diagrams-Charts](Diagrams-Charts) — are the templates; copy their structure and tone exactly.

**Guide pages** (skills) are looser but keep the same spine: what it is, why you'd care, one complete example, gentle next steps, common mistakes, where next.

**Reference pages** are allowed to be terse, but rule 3 still applies to any code they show, and generated pages ([Ref-Diagram-types](Ref-Diagram-types)) must say so at the top with the version they were generated from.

## Mechanics

- Flat namespace: every page name carries its section prefix (`Guide-…`, `Diagrams-…`, `Ref-…`, `Dev-…`).
- New page? Add it to [_Sidebar](_Sidebar) in its section, and check [Home](Home)'s path table.
- Internal links are relative (`[text](Diagrams-ERD)`); run a link check before pushing.
- Interface screenshots live in `assets/` and are referenced as `assets/name.png`.

## Proposing a page (collaborators and everyone else)

Open an issue with: the page's working title, which section it belongs to, the six-part outline (for diagram pages) or the guide spine, and which live example it will use. A collaborator picks it up from there — the fastest proposals are the ones where the example already exists in the site's catalogue.

---

Applies to DDN 0.7.x.

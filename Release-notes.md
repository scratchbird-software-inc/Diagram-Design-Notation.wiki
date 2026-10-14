# Release notes — in plain language

## October 9–14, 2026 — 0.8.0 alpha

The unified workspace now manages shared models, multiple views/data bindings,
reusable settings, DDNA rules and DDNN documents. View tabs retain their own state;
accepted changes share validation and undo/redo; workspace ZIPs retain companion
files, loaded traces and view sessions. Notes support text-only Markdown/code and
scrolling, with configurable table/note order.

Active-editor improvements include creation destinations, sizing/columns,
comparison, attachment controls, timeline movement and explicit calendars/zones,
host-provided DDNN loading and local publication tiles. Palette shapes, tab
navigation, action recovery, Select/Pin movement and repeated Link-to were repaired.

[CI is green at 9899e2c5](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/actions/runs/38578889318),
and the website is deployed. The remaining limits are listed in the
[workspace guide](Guide-Unified-workspace). This is not a 0.9.1 release or a claim
of full DDNA engine conformance. All processing remains client-side; stored SQL
is inert. The entries below describe historical releases, not the current toolbar.


The full, technical history lives in the repo's [CHANGELOG](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/blob/main/CHANGELOG.md). This page translates the highlights for humans. The wiki itself is stamped **Applies to DDN 0.7.x** on every page.

## DDN 0.7.0 (September 25, 2026)

A packaging release: one version number across the whole project — runtime, CLI, packages, docs, site, and every stamp baked into rendered output. **Not a language change**: your `ddn "0.5"` files are untouched, and the core registry stays `ddn-core@0.3`.

What you actually got:

- **Everything says 0.7.0.** Runtime, CLI (`cli.js --version` now exists), website pages, and rendered SVGs all agree, from a single source of truth. No more archaeology to learn which version drew a picture.
- **Every golden example re-rendered and audited.** The whole example corpus was normalized (whitespace only — never meaning) and re-rendered by the 0.7.0 runtime; a permanent headless-browser gate now crawls every "open in tool" link on the site and proves each one renders. Broken example links can't sneak back.
- **A much better authoring reference.** The AI/authoring reference grew use-when guidance for all 98 diagram profiles and fix-it guidance for 53 common error codes, plus worked recipes that are all machine-checked (this wiki's [reference pages](Ref-Diagram-types) borrow from it heavily).
- **A friendlier tool.** The appearance drawer now covers *every* presentation option the engine accepts, and the base-font control explains itself: set text too small and you get the `DDN071` message that does the math and names the smallest allowed value, instead of a silent refusal.

## Historical changes after 0.7.0

These landed after the 0.7.0 stamp and were the initial post-0.7 tool additions (they're "Unreleased" in the CHANGELOG for now):

- **Design mode.** The designer is the viewer with more functionality: `?mode=design` adds an on-stage design bar — **Add element** (searchable kind palette, click to place) and **Connect** (click source, click target, pick a verb) — with drag-to-pin armed by default. Every gesture is an ordinary undoable source edit. Tour: [Designing visually](Guide-Designing-visually).
- **A real host I/O contract.** Embedding pages can pass DDN **in** as a variable (`DDNTool.setSource`), get notified on every edit (`onSourceChange`), and read the (edited) source back **out** (`getSource`) — appearance round trips byte-identical, in every mode, worker on or off. Details: [Passing data in and out](Dev-Passing-data-in-and-out).
- **Host-controlled chrome.** `?toolbar=off` plus per-drawer `api` states let an embedding page decide exactly which drawers exist and who may open them. Details: [Embedding the viewer](Dev-Embedding-the-viewer).

## Recent history worth knowing (0.6 line)

The 0.6 beta series brought the unified tool itself (one page replacing the old viewer/studio/editor trio), worker-based rendering with the never-a-wrong-picture verification guard, flow animation (moving markers and pulses), isometric depth as an optional module, the compact authoring forms ([guide](Guide-Compact-syntax)), reuse templates ([guide](Guide-Reuse)), and view chrome options (legend/title/footer). If you're returning after a while: [Using the tool](Guide-Using-the-tool) is the fastest re-orientation.

## How releases work here

- The language and the runtime version independently; files declare their language (`ddn "0.5";`) and the site stamp tells you the runtime that drew the picture.
- Wiki pages are re-checked against each release — screenshots and examples track the current site, and a wiki review is part of the release checklist.

---

Applies to DDN 0.7.x.

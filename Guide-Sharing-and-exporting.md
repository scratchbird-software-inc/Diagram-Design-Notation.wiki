# Sharing and exporting

**October 14 update:** the 0.8.0 alpha tools now manage DDN models/views,
DDNA companions and DDNN text documents together. See [Unified workspace](Guide-Unified-workspace)
for current section editing, save/reopen and session-state limits.


You've made a diagram. Now it needs to go somewhere: a wiki page, a slide deck, a teammate's inbox, your own website. Here's how each route works, and when to pick which.

## The four ways to share

| Way | Best for | Keeps it live? |
| --- | --- | --- |
| Share a **link** to the tool | "Come look at this, and poke at it yourself" | Yes — full tool |
| Export **SVG** | Wikis, docs, READMEs, print | Image; can keep animation |
| Export **PNG / WebP** | Slides, chat, social, anywhere images go | Static image |
| Embed in your **own page** | Apps, dashboards, your product | Fully live |

## Sharing a link (the nicest option)

Every state of the tool is a URL. When you open an example with `?src=…` and flip views, the address bar stays shareable — copy it, send it, and the other person lands on exactly what you saw.

[Example: this link](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/37-crows-foot-erd.ddn&mode=explore) always opens the crow's-foot ERD in explore mode.

Why links beat screenshots: the reader can zoom, open the source, and learn. Why links don't always win: they need the tool (fine on the web, useless in a printed report), and `?src=` links need the `.ddn` file to live at a web address the reader can reach.

You can also control *how much tool* they get with the mode: `?mode=view` for a clean look-with-zoom, `?mode=diagram` for just the picture. Modes are covered in [Using the tool](Guide-Using-the-tool).

## Exporting a picture

Open the **export drawer** (download icon in the toolbar):

- **SVG** — the default choice. A vector file: crisp at any size, small, and editable in vector tools. Wikis, docs, and READMEs render it beautifully, and it plays along with dark mode better than a raster.
- **PNG (2×)** — rendered at double resolution, so it stays sharp on high-density screens and projectors. Pick this when the destination can't do SVG (older Office, some chat tools).
- **WebP (2×)** — same idea, smaller file. Good for the web when SVG isn't an option.

Three rules to remember:

1. **Your appearance overrides travel.** Export *after* tweaking the look in the appearance drawer — the export carries what you see.
2. **Your zoom doesn't matter.** A 25% view and a 400% view export identical files. Zoom is your window, not the picture.
3. **Animation is optional.** Diagrams with motion export with a SMIL animation by default; untick **Include animation** for a static frame (required for print and for image viewers that don't play SMIL).

## Animated vs static — how to choose

Motion earns its keep when it shows *flow* — which way things move, in what order (see the [motion showcase](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore)). If the animation is just decoration, export static: static is smaller, prints, and never distracts.

Test your target: GitHub READMEs and most browsers play animated SVG; PowerPoint and many image viewers don't. When in doubt, ship static plus a "see it live" link.

## Embedding in Markdown, wikis, and docs

An exported SVG is just an image:

```markdown
![Order pipeline, animated](order-pipeline.svg)
```

That's the whole snippet — one standard Markdown image line. Pair it with a live link so curious readers can explore:

```markdown
![Order pipeline, animated](order-pipeline.svg)
[Open the live version](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore)
```

You can also hotlink the project's pre-rendered gallery plates, like this wiki does — every gallery SVG is a stable URL (see the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/)). For *your own* diagrams, export the file and commit it next to the doc that uses it.

## File naming and multi-file projects

A few habits that save future-you some pain:

- **One topic per file, named after the topic:** `library-schema.ddn`, `returns-flow.ddn`. The name shows up in the tool's picker and in exports.
- **Give views meaningful names and titles.** The view title is what readers see as the diagram's heading.
- **Split shared stuff out.** When several diagrams share the same style, put the format in its own file (the examples call theirs `shared.ddn`) and `import` it. One change, every diagram updates.
- **Save the workspace.** Multi-file projects download from the files drawer as one `.zip` (or `.json` snapshot). Keep that as your checkpoint — the tool saves nothing on its own.
- **Remember where the truth lives.** The `.ddn` source is the master; exported images are copies. Re-export after edits instead of touching up pictures by hand.

## Saving your work — the honest bit

The tool runs entirely in your browser and **keeps nothing** when you close the tab. "All processing is local to this page" also means "all *forgetting* is local to this page." Before you close:

- Download your file or workspace from the **files drawer**, or
- copy the source drawer text into your editor, or
- save an **example snapshot** from the export drawer for a full-fidelity project state.

If you embed DDN in your own app, your app decides when to save — the contract for that is in [Passing data in and out](Dev-Passing-data-in-and-out).

## Where next

- [Using the tool](Guide-Using-the-tool) — the export drawer in pictures.
- [Dev quickstart](Dev-Quickstart) — embedding live diagrams in your own pages.

---

Updated for DDN 0.8.0 alpha; historical examples may declare earlier source dialects.

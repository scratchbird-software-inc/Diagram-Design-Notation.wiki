# Using the tool — the full walkthrough

This is the grand tour of ScratchWeaver, the DDN tool that runs in your browser: [open it here](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html). Every button, every drawer, what it's for, and why you'd use it.

The screenshots below were taken against the live 0.7.0 site. They were captured with the tool's documented `?worker=off` fallback pinned in the URL — headless screenshots can race the normal background renderer, so the shots use the synchronous path. **The picture you see is identical either way**; the fallback only changes *where* the drawing maths runs. Numbered red dots match the legend under each image.

## The big picture: explore mode

![The tool in explore mode showing a crow's-foot ER diagram](assets/tool-explore.png)

This is **explore mode**, the default — full toolbar, every drawer one click away. (The ER diagram shown is the [crow's-foot example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/37-crows-foot-erd.ddn&mode=explore).)

1. **View / example picker.** When files or views are loaded, this dropdown flips between them. One file can hold many views — this is how you wander.
2. **Drawer icons.** Left to right: files (folder), appearance (sliders), source (`<>`), export (download arrow). Each opens a panel that slides over the stage. Click again (or the × in the panel) to close.
3. **Fit controls.** *Fit* fills the stage with the whole diagram; *Fit W* / *Fit H* match width or height; *100%* shows real pixels. Use Fit when you're lost — it always brings the whole picture back.
4. **Zoom.** Slider, minus/plus, and the current percentage. Your mouse wheel zooms too, centred wherever the pointer is. Zooming never changes the diagram — only your window on it.
5. **Drag pins.** When this is on, you can drag an element and it *stays* — its position gets written into the source as a pin. Off by default so you can't rearrange things by accident.
6. **Settings (gear).** Drawer preferences. You can hide drawers you never use, or set which ones open at start.
7. **The stage.** The drawing itself. Drag the background to pan. Click an element to select it (the inspector, in the source drawer, tells you about it).
8. **Status bar.** Which file and view you're looking at, and quiet facts like "all processing is local to this page" — because it is.

## Appearance drawer — change the look, not the truth

![The appearance drawer open](assets/tool-drawer-appearance.png)

Everything here is a **presentation override**: it changes how the diagram draws right now, without rewriting your source. That's why you can play freely — "As authored" always puts it back.

1. **Style.** Drawing style (standard vs hand-drawn), palette (including dark), font, routing (how the lines travel), curve and crossing behaviour.
2. **Layout.** Placement and spacing hints, base font size, grid step, pen roughness for the hand-drawn look.
3. **Content.** How much detail shows: fields, labels, datatypes, the little kind indicators.
4. **Chrome.** The legend, title block, and footer line around the diagram.
5. **Page.** Artboard size in pixels when you need an exact fit for slides or print.
6. **The stage keeps up.** Every change re-renders the diagram live, so you see the effect immediately.

Why the split? Because "what the diagram says" and "how it looks today" are different decisions. The [three parts](Guide-The-three-parts) page explains the idea; this drawer is where you feel it.

Two things worth knowing:

- **Base font has a floor.** If you set a font so small that the tiniest text would drop below the readability minimum, the tool refuses and tells you the smallest allowed value (error `DDN071`). Annoying for a second; kind to your readers forever.
- **Overrides can be saved.** When you export or a host app asks for the source "with appearance", your overrides are written back into the source properly — see [Sharing and exporting](Guide-Sharing-and-exporting).

## Source drawer — where the text lives

![The source drawer open](assets/tool-drawer-source.png)

1. **File picker and Apply.** Choose which workspace file you're editing, then **Apply** your edits, **Discard** them, or tick **Live apply** to re-render on every keystroke.
2. **Editing tools.** Undo, redo, find, replace, go-to-line. Everything a text editor should have.
3. **The editor.** The actual DDN text. Break something and you get a red, coded message naming the line — DDN would rather complain clearly than draw something wrong.
4. **Inspector.** Click any element in the diagram and this panel offers guided edits: rename it, change its kind, pin or hide it, add a field, delete it — all written back as proper source edits (so they undo cleanly). The **Add** buttons create elements and relations with the same gestures as [design mode](Guide-Designing-visually).

## Files drawer — getting diagrams in and out

![The files drawer open](assets/tool-drawer-files.png)

1. **Open.** Open `.ddn` files, a whole folder, or a workspace `.zip`/`.json`. **Merge** adds files to what's already loaded; **New** starts a fresh file.
2. **Example catalogue.** Over a hundred working examples ship inside the tool — search them, click one, it loads. The fastest way to learn any diagram type is to open its example and read the source.
3. **Workspace files.** Everything currently loaded. Multi-file projects (one file importing another) show up here; add, rename, or delete files.
4. **Download.** Save a single file, or the whole workspace as `.zip` or `.json`. This is how you take your work home — remember, nothing is saved anywhere else.
5. **Paste source.** Paste DDN text straight in. You can also drop files *anywhere on the page* — no need to aim at this drawer.

## Export drawer — taking the picture with you

![The export drawer open](assets/tool-drawer-export.png)

1. **Export SVG / PNG (2×) / WebP (2×).** SVG stays crisp at any size (best for wikis and docs); PNG and WebP are rendered at double resolution for slides and social posts. Exports carry your current appearance overrides. Your zoom level never changes the export — a 30% view exports exactly like a 300% view.
2. **Include animation (SMIL).** If the diagram has motion, this keeps it moving in the exported SVG. Untick it for a static frame (needed for print, and for viewers that don't play SMIL).
3. **Save example snapshot.** Saves the whole workspace as one JSON file — handy for sharing a project state or filing a bug report.
4. **The fine print.** The drawer reminds you of both rules above, right where you need them.

## Animation drawer — when the diagram moves

![The animation drawer open on an animated example](assets/tool-drawer-animation.png)

Some diagrams carry motion — like the [order pipeline example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore) shown here, where markers travel along the flow lines. Movement earns its keep when it shows *direction and sequence*: which way does the data flow, and what happens first?

1. **Pause / Step one hop.** Freeze the motion, or advance it one "hop" at a time — great for walking a team through a flow on a projector.
2. **Speed.** Re-times the whole animation (½×, 1×, 2×…). Base speeds come from the diagram itself.
3. **Flow.** Playback direction options.
4. **Status.** What's playing and how fast. Pause choices last for your session only.
5. **Play/pause in the toolbar.** Animated diagrams also get a quick play/pause button up top, no drawer needed.

## The other modes

The same page wears five faces, picked with the `?mode=` URL parameter:

| Mode | What you get | Use it for |
| --- | --- | --- |
| `diagram` | Bare stage. No toolbar, no drawers | Embedding a picture in another page |
| `view` | Stage plus zoom/fit controls | Letting readers explore without tempting them to edit |
| `explore` | Everything (the default) | Learning, browsing, tweaking |
| `edit` | Everything, source drawer open | Text-first authoring |
| `design` | Everything plus click-to-draw tools | Visual authoring — see [Designing visually](Guide-Designing-visually) |

![Diagram mode: just the picture, no chrome](assets/tool-diagram-mode.png)

That's **diagram mode** above: 1. the stage fills the whole page, 2. the status bar quietly remains. It's the same tool — which means anything you can make in explore mode, you can publish in diagram mode with one URL change.

## If something looks wrong

- **Blank stage?** Check the status bar for a message. Dropped the wrong file? Open the files drawer and pick an example to confirm the tool itself is fine.
- **Red error banner?** It's a coded diagnostic. The code and the line number are the answer, not noise.
- **Diagram looks stuck / spinner forever?** Add `?worker=off` to the URL. That switches rendering to the main thread (same picture, documented fallback) and tells you whether the background worker was the problem.

## Where next

- [Designing visually](Guide-Designing-visually) — the design-mode walkthrough.
- [Sharing and exporting](Guide-Sharing-and-exporting) — formats, embedding, file naming.
- [The three parts](Guide-The-three-parts) — why appearance overrides never touch your data.

---

Applies to DDN 0.7.x.

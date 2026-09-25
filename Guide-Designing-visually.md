# Designing visually — the design-mode walkthrough

Don't want to type DDN? You don't have to. **Design mode** lets you click a diagram into existence: pick a shape from a palette, click the stage to drop it, click two shapes to connect them. Behind the scenes, the tool writes real DDN source for you — so everything you draw can still be read, edited, and shared as text.

That's the key idea: **the designer is not a separate app.** It's the same tool as the [viewer](Guide-Using-the-tool), same page, same file format — with the drawing tools switched on. There's nothing to convert and nothing to lose.

## Opening design mode

[Open the tool in design mode](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design) — or take any [example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/05-flow.ddn&mode=design) along for the ride by adding `?mode=design` to its link.

![Design mode: the design bar sits above the stage](assets/tool-design-mode.png)

1. **Add element.** Opens the kind palette (below).
2. **Connect.** Starts the two-click connection gesture (below).
3. **Drag pins — armed by default.** In design mode the toolbar's drag-pins toggle starts *on*, because you're here to arrange things. Drag any element to fix its position; untick any time to hand layout back to the engine.
4. **Source drawer — open by default.** Watch closely when you draw: every click writes DDN text right here. This is the best DDN teacher there is.
5. **Inspector.** Click any element to rename it, change its kind, pin or hide it — all as proper, undoable source edits.

One honest limitation: **Add element and Connect work on graph-style diagrams** (flowcharts, ER diagrams, architecture — things with boxes and lines). On data-driven pictures like charts and timelines the buttons disable with a tooltip explaining why: those pictures are computed from records, so there is no sensible "empty spot" to drop a box. Editing their data in the source drawer works everywhere, though.

## Adding an element: the palette

Click **Add element** and a palette of every kind DDN knows appears — each drawn with its real glyph, so you can see the shape before you commit.

![The kind palette, open and searchable](assets/design-palette.png)

1. **Search box.** Type "table", "person", "decision"… the list filters as you type. You don't need to know the exact kind names; describe the thing and search.
2. **The kinds.** Scroll the full list. Each row shows the glyph and a plain name ("Business entity / concept", "Glossary term").

Pick a kind and the palette closes — the gesture is now **armed**. The next click on the stage does three things at once:

- creates the element at that spot,
- **pins** it there (it stays put while the engine arranges everything else),
- selects it in the inspector, ready for you to type its name.

One click, one undoable source edit. Changed your mind before clicking? **Esc** cancels.

## Connecting two elements

![Connect mid-gesture: source picked, waiting for the target](assets/design-connect.png)

1. **Connect, armed.** The button stays highlighted while the gesture is live.
2. **The hint line.** The tool narrates what it wants next: "click the SOURCE element", then (as in this shot) "source is picked — now click the TARGET (Esc cancels)". You always know where you are in the gesture.
3. **The source element.** Already clicked. Click the target, pick a verb (the relation kind) from the little popup, optionally add a label — done. One relation, created as source text.

Connect **stays armed** after each relation, so chaining several links is quick: source, target, verb; source, target, verb. Esc when you're finished.

## Why "it's all source edits" matters

Every visual gesture — place, connect, drag-pin, inspector rename — goes through the same authoring engine as typing in the source drawer. Consequences you'll actually feel:

- **Undo works on everything.** Drew a box in the wrong spot? Undo, exactly like a typo.
- **Round-tripping is free.** Draw a bit, tweak the text, draw some more. Nothing gets out of sync because there is only one truth: the source.
- **Hosts can script it.** If you embed the designer in your own page, the same gestures are available to your code — see [Embedding the designer](Dev-Embedding-the-designer).

## Getting your DDN out

When the picture looks right:

- **Read the source drawer.** Your whole diagram is right there as text. Copy it into a `.ddn` file and it's yours — version it, email it, wiki it.
- **Download from the files drawer.** Single file, or the whole workspace as `.zip`/`.json`.
- **Export the picture** from the export drawer if all you need is the image.

Full details in [Sharing and exporting](Guide-Sharing-and-exporting).

## A gentle first exercise

1. Open [design mode with a blank slate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design) and start a new file from the files drawer.
2. Add element → search "start" → place it. Add a "process". Add an "end".
3. Connect them: start → process → end with `flow.next` verbs.
4. Watch the source drawer after every click. Read what got written. *That* is DDN — you now know both ways to make it.

## Common mistakes

- **Drawing on a chart view.** If Add element is greyed out, check the tooltip — switch to a graph view (or the `ddn@1` / `flow.basic@1` profile) first.
- **Forgetting Esc.** Armed gestures wait patiently. If clicks are "doing nothing", look at the hint line — you're probably mid-gesture.
- **Fighting the layout.** If you drag everything by hand, you lose the engine's help. Pin only the few things you care about; let the engine do the rest.
- **Thinking design mode is a different file format.** It isn't. It's the same source, which is why [the three parts](Guide-The-three-parts) still apply.

## Where next

- [Using the tool](Guide-Using-the-tool) — the rest of the interface.
- [Flowcharts](Diagrams-Flowcharts) — a great first thing to draw visually.
- [Embedding the designer](Dev-Embedding-the-designer) — give *your* users this same editor.

---

Applies to DDN 0.7.x.

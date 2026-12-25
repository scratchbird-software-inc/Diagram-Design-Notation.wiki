![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Layout algorithms — picking the placement

One small hierarchy rendered by each native placement algorithm: grid, layered, tree, circular, radial, organic and more.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=layered&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=layered&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=layered&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/gallery/src/layouts.ddn)

## Why use it?

The algorithm is the argument structure: layered reads as flow, tree as descent, radial as containment — pick deliberately.

## When it helps

Any new view: choose the placement that matches the question before tuning anything else.

## How to read it

- Switch variants: same six elements, same relations — only the placement changes.

- Read the layered variant for direction, the radial for orbit distance, the grid for census.

## What you need

- The model

- The algorithm declaration (and its root/columns/direction where relevant)

## Things to check

- Do not hand-tune positions before the algorithm is right — that is fighting the tool.

- A tree algorithm on a cyclic graph hides the cycles; check the relation kinds first.

**Scope of this diagram**

The registry's native and pattern algorithms; custom placement is the pinned-placement technique.

## Work with the converted example

- Open the viewer and select `layered`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Grid variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=grid&mode=view)

- [Tree variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=tree&mode=view)

- [Circular variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=circular&mode=view)

- [Radial variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=radial&mode=view)

- [Organic variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flayouts.ddn&view=organic&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/layout-algorithms.html). Current contract: `ddn-next-1`, utility API 1.0.

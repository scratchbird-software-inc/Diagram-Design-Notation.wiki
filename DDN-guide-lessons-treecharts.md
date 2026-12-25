![Sunburst: Shows groups inside groups as rings.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-sunburst-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Tree and radial chart pack

Hierarchies as nested area: sunbursts, tidy/radial trees, circle packing and packed bubbles from one hierarchy.

[chart.sunburst@1](DDN-reference-profiles-chart-sunburst-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=sunburst&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=sunburst&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=sunburst&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/63-tree-charts.ddn)

## Why use it?

Nested magnitude reads differently in each form — the pack lets the data pick the right one.

## When it helps

Org size, budget trees, file storage, taxonomy size.

## How to read it

- Area is value, nesting is structure.

- Read outward (sunburst) or along branches (trees) — never compare area across different forms directly.

## What you need

- The hierarchy

- The value per node

- The depth you actually have

## Things to check

- Do not force deep hierarchies into a sunburst — they become confetti.

- Do not compare sibling sizes across separate charts.

**Scope of this diagram**

Declared hierarchy and values; layout is deterministic per form.

## Work with the converted example

- Open the viewer and select `sunburst`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Tidy tree variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=tidytree&mode=view)

- [Radial tree variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=radialtree&mode=view)

- [Circle packing variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=circlepack&mode=view)

- [Packed bubbles variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F63-tree-charts.ddn&view=packedbubble&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/treecharts.html). Current contract: `ddn-next-1`, utility API 1.0.

![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Route options — curved, orthogonal and rounded

Relation routing as a declaration: curved flows, orthogonal corridors, rounded corners — and per-relation overrides.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mindmap_classic&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mindmap_classic&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mindmap_classic&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/17-curved-relations.ddn)

## Why use it?

Routing is readability infrastructure: the same graph reads cleanly or not at all depending on the corridors.

## When it helps

Dense diagrams, publication-quality output, or matching a house routing style.

## How to read it

- Switch variants: same graph, different route geometry — curved for organic flow, orthogonal for engineering reading.

- The mixed variant shows overrides: one view, independent route styles per relation.

## What you need

- The model

- The routing declaration per view or per relation

## Things to check

- Do not mix route styles without a reason — the mixed variant is a capability demo, not a recommendation.

- A route is never a fact: crossings and curves carry no semantics.

**Scope of this diagram**

Declared routing options; the router optimises within the declaration, it does not infer intent.

## Work with the converted example

- Open the viewer and select `mindmap_classic`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Curved hand-drawn variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mindmap_handdrawn&mode=view)

- [Orthogonal variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mindmap_angular&mode=view)

- [Rounded variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mindmap_rounded&mode=view)

- [Per-relation override variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F17-curved-relations.ddn&view=mixed&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/route-options.html). Current contract: `ddn-next-1`, utility API 1.0.

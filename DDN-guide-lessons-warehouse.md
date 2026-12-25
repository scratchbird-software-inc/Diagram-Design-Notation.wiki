![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Dimensional warehouse / star schema

A star schema: one fact table surrounded by dimensions, with grain declared.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F15-warehouse.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F15-warehouse.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F15-warehouse.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/15-warehouse.ddn)

## Why use it?

The star makes analytical queries legible — and the grain declaration prevents the classic double-count.

## When it helps

Designing marts, cubes or any reporting model.

## How to read it

- The fact table is events or measurements; dimensions answer who/what/where/when.

- Every fact row means exactly one thing — that is the grain.

## What you need

- The grain

- The measures

- The dimensions and their levels

## Things to check

- Do not mix grains in one fact table.

- Do not let a dimension quietly become a second fact table.

**Scope of this diagram**

Model documentation; no aggregation is computed by this view.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/warehouse.html). Current contract: `ddn-next-1`, utility API 1.0.

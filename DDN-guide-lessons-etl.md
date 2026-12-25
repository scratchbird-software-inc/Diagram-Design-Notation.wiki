![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# ETL pipeline — sources to marts

A nightly extract-transform-load pipeline in the data-flow idiom: sources, landing, staging, conformance and the marts it feeds.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fetl.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fetl.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fetl.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/etl.ddn)

## Why use it?

Pipeline reviews fail on invisible handoffs; drawing every read/write makes an unverified hop a visible gap.

## When it helps

Batch integration design, data-platform documentation, impact analysis ("who reads this table?").

## How to read it

- Activities transform; datasets hold; read/write arrows show which direction data moves on each hop.

- Trace one field from source to mart — every transform it crosses is a place it can change meaning.

## What you need

- The sources

- The transforms and their order

- The target marts

## Things to check

- Do not draw a dataset-to-dataset arrow with no activity between — the transform is the point.

- A mart nobody declared a consumer for is shelf-ware.

**Scope of this diagram**

Declared flow in the DFD idiom; job scheduling, data quality and volumes are documented elsewhere.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/etl.html). Current contract: `ddn-next-1`, utility API 1.0.

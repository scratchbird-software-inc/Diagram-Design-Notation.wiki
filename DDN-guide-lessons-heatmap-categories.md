![Colour grid: A grid where the colour of each square shows how big the number is.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-heatmap-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# Categorical status matrix

A status board: cells coloured by category (ok/degraded/down/unknown) rather than number.

[matrix.heatmap@1](DDN-reference-profiles-matrix-heatmap-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=heat_categories&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=heat_categories&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=heat_categories&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

One glance answers "what is on fire" across many small services.

## When it helps

Operations walls and release readiness boards.

## How to read it

- Categories are declared sets with declared colours.

- Unknown is a category, not a colour to ignore.

## What you need

- The services/axes

- The category set

- A colour per category

## Things to check

- Do not add a category without a colour and a meaning.

- Do not let stale data look fresh — timestamp the board.

**Scope of this diagram**

Declared categories from declared data; no live probing.

## Work with the converted example

- Open the viewer and select `heat_categories`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/heatmap-categories.html). Current contract: `ddn-next-1`, utility API 1.0.

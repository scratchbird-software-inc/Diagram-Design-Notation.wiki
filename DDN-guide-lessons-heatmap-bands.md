![Colour grid: A grid where the colour of each square shows how big the number is.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-heatmap-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# Risk/priority matrix with threshold bands

A heatmap whose colours come from declared thresholds: green/amber/red by band, not by raw magnitude.

[matrix.heatmap@1](DDN-reference-profiles-matrix-heatmap-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=heat_bands&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=heat_bands&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=heat_bands&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Reviewers ask "is it bad?" before "how big?" — bands answer the first question without hiding the second.

## When it helps

Risk registers, SLO dashboards, priority triage.

## How to read it

- Band boundaries are data, declared in the view — read them before the colours.

- A cell near a boundary is a judgement call, not a colour.

## What you need

- The measure

- The thresholds

- The items on the axes

## Things to check

- Do not tune a threshold to make a cell change colour without saying so.

- Do not use red/green without a non-colour cue.

**Scope of this diagram**

Declared bands from declared data; the thresholds are policy, not statistics.

## Work with the converted example

- Open the viewer and select `heat_bands`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/heatmap-bands.html). Current contract: `ddn-next-1`, utility API 1.0.

![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Multiple-line chart

Several series as overlaid lines on one axis: trend comparison without stacking.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=multiseries_line&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=multiseries_line&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=multiseries_line&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Overlay is the honest way to compare trajectories that should not be added.

## When it helps

KPIs per service, per cohort, per period.

## How to read it

- Colour is the series; the legend is the contract.

- Lines cross freely — crossing is not interaction.

## What you need

- The series list

- The shared axis

- The values

## Things to check

- Do not overlay more lines than colours can distinguish.

- Do not give two series the same name on different scales.

**Scope of this diagram**

Declared records; bounded native marks.

## Work with the converted example

- Open the viewer and select `multiseries_line`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/multi-line.html). Current contract: `ddn-next-1`, utility API 1.0.

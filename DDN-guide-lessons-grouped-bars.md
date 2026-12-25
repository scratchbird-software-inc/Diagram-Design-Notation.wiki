![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Grouped multi-series bars

Several series side by side per category: comparison across groups without stacking.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=grouped_bars&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=grouped_bars&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=grouped_bars&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Side-by-side is the honest comparison when absolute values matter more than composition.

## When it helps

This period vs last, plan vs actual, per team or product.

## How to read it

- Same colour means same series across groups.

- Read per group first, then across groups within one series.

## What you need

- The categories

- The series

- The values with unit

## Things to check

- Do not group more series than the eye can separate.

- Do not let one tall group squash the rest of the scale.

**Scope of this diagram**

Declared records; bounded native marks.

## Work with the converted example

- Open the viewer and select `grouped_bars`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/grouped-bars.html). Current contract: `ddn-next-1`, utility API 1.0.

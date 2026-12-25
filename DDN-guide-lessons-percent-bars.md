![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Percentage-stacked bars

Each bar normalised to 100%: composition comparison across categories of different sizes.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=percent_bars&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=percent_bars&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=percent_bars&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

When the mix matters more than the mass, normalising removes the size argument.

## When it helps

Share of type/status per category across unequal categories.

## How to read it

- Every bar is 100% — compare segment shares, not heights.

- Percentages derive from the records, never from entered numbers.

## What you need

- The categories

- The segments per category

- The segment order

## Things to check

- Do not forget the small category whose 40% is 3 records.

- Do not mix absolute and percentage bars on one chart.

**Scope of this diagram**

Declared records; normalisation is computed from them.

## Work with the converted example

- Open the viewer and select `percent_bars`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/percent-bars.html). Current contract: `ddn-next-1`, utility API 1.0.

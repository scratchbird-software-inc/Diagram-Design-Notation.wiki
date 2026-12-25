![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Signed stacked bars

Composition per category as stacked segments, including negative contributions across zero.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=stacked_bars&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=stacked_bars&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=stacked_bars&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Part-to-whole with a baseline: gains above, losses below.

## When it helps

Budget vs variance, contribution breakdowns, reconciliations.

## How to read it

- Segments stack from the zero line out, in declared series order.

- The total is the stack height, not a separate mark.

## What you need

- The categories

- The signed series values

- The series order

## Things to check

- Do not stack things that are not additive.

- Do not hide the zero line when signs mix.

**Scope of this diagram**

Declared records; bounded native marks.

## Work with the converted example

- Open the viewer and select `stacked_bars`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/stacked-bars.html). Current contract: `ddn-next-1`, utility API 1.0.

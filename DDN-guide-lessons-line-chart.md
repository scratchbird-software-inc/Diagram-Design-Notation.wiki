![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Line chart

A data-bound line chart: an ordered series over an ordered axis, from declared records.

[chart.basic@1](DDN-reference-profiles-chart-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=chart_line&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=chart_line&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=chart_line&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

Trend is the question lines answer best — and the records behind the line stay inspectable.

## When it helps

Anything over time or another ordered axis.

## How to read it

- The axis order comes from the data, not the alphabet.

- A line connects consecutive points — it is not a regression.

## What you need

- The ordered axis

- The value with unit

- The records

## Things to check

- Do not draw a line across a gap as if it were measured.

- Do not read slope without reading the axis scale.

**Scope of this diagram**

Declared records and bounded native marks; no trend computation.

## Work with the converted example

- Open the viewer and select `chart_line`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/line-chart.html). Current contract: `ddn-next-1`, utility API 1.0.

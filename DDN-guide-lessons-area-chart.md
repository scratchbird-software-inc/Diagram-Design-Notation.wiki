![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Area chart

A filled series: the line plus the weight of what is under it.

[chart.basic@1](DDN-reference-profiles-chart-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=chart_area&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=chart_area&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=chart_area&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

When volume matters as much as direction, the filled form says both.

## When it helps

Totals evolving: throughput, stock, energy.

## How to read it

- The top edge is the value; the fill is emphasis, not a second series.

- Stacked areas read as composition — this one reads as one series.

## What you need

- The ordered axis

- The value with unit

- The records

## Things to check

- Do not fill a series that can go negative without saying where zero is.

- Do not read the filled area as a probability.

**Scope of this diagram**

Declared records; bounded native marks.

## Work with the converted example

- Open the viewer and select `chart_area`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/area-chart.html). Current contract: `ddn-next-1`, utility API 1.0.

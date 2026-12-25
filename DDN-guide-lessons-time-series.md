![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Calendar-ordered time-series

A series on a real calendar axis: dates are data, spacing is honest.

[chart.basic@1](DDN-reference-profiles-chart-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=time_series&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=time_series&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=time_series&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

Equal spacing for unequal time gaps is the most common chart lie; the calendar axis removes it.

## When it helps

Anything timestamped: metrics, events, activity.

## How to read it

- Gaps on the axis are gaps in time, not missing pixels.

- Read the timezone note before comparing days.

## What you need

- The timestamps

- The values

- The timezone of the records

## Things to check

- Do not resample silently — the axis shows what was recorded.

- Do not compare series on different time axes.

**Scope of this diagram**

Declared timestamps and bounded marks; no forecasting.

## Work with the converted example

- Open the viewer and select `time_series`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/time-series.html). Current contract: `ddn-next-1`, utility API 1.0.

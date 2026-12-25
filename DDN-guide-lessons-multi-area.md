![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Multiple-series area chart

Several series as stacked areas: composition of a total over an ordered axis.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=multiseries_area&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=multiseries_area&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=multiseries_area&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Shows both the total trajectory and who contributes to it.

## When it helps

Load, cost or traffic broken down by source over time.

## How to read it

- The top edge is the total; the bands are the parts, in declared order.

- A band swallowing another is data, not a rendering bug.

## What you need

- The series

- The stacking order

- The values

## Things to check

- Do not stack series that are not parts of one whole.

- Do not put the volatile series at the bottom where it wobbles everything.

**Scope of this diagram**

Declared records; bounded native marks.

## Work with the converted example

- Open the viewer and select `multiseries_area`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/multi-area.html). Current contract: `ddn-next-1`, utility API 1.0.

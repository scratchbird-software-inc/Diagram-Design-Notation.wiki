![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Pareto chart

Categories sorted by count descending, with the cumulative share line: the vital few versus the trivial many.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=pareto&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=pareto&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=pareto&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

It tells you which three fixes kill most of the problem.

## When it helps

Defect triage, incident categories, complaint analysis.

## How to read it

- Bars descend left to right; the line is cumulative share.

- The 80% mark is a reading aid, not a law.

## What you need

- The categories

- The counts

- The cumulative line

## Things to check

- Do not sort by anything but count — that is the point.

- Do not merge the tail into "other" without a label.

**Scope of this diagram**

Declared counts; the cumulative line derives from them.

## Work with the converted example

- Open the viewer and select `pareto`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/pareto.html). Current contract: `ddn-next-1`, utility API 1.0.

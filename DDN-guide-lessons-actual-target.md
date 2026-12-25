![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Actual versus target / layered marks

Measured values and supplied target marks on one scale: bars for actual, a line for the declared target.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=actual_target&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=actual_target&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=actual_target&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Performance against a requirement is visible, and the target's provenance stays inspectable.

## When it helps

Comparative quality and operations reports.

## How to read it

- The target is a separate source fact, not a computed decoration.

- Layers are declared per series: which mark plays which role.

## What you need

- The actual series

- The target series and where it came from

- The shared unit

## Things to check

- A target line is not a statistical control limit.

- Do not change the target by dragging a line — change the record.

**Scope of this diagram**

Finite arithmetic and bounded marks; no independent multi-unit axes.

## Work with the converted example

- Open the viewer and select `actual_target`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/actual-target.html). Current contract: `ddn-next-1`, utility API 1.0.

![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Scatter and perceptual plots

Points in two dimensions: correlation, clusters and outliers from declared records.

[chart.basic@1](DDN-reference-profiles-chart-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=scatter&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=scatter&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=scatter&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

Averages hide structure that only the cloud shows.

## When it helps

Exploring relationships between two measures.

## How to read it

- Each point is one record on two axes.

- A cluster is a hypothesis to investigate, not a conclusion.

## What you need

- The two measures with units

- The records

- Any grouping

## Things to check

- Do not read correlation as causation.

- Do not crop an outlier out of the frame silently.

**Scope of this diagram**

Declared points; no regression or clustering is computed by this view.

## Work with the converted example

- Open the viewer and select `scatter`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/scatter.html). Current contract: `ddn-next-1`, utility API 1.0.

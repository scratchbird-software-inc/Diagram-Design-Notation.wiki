![Violin plot: Shows the shape of the spread for each group.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-violin-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Distribution chart pack

The distribution family beyond the histogram: violin shapes, density curves, Q-Q plots and quantile dots from one record set.

[chart.violin@1](DDN-reference-profiles-chart-violin-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F62-distribution-charts.ddn&view=violin&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F62-distribution-charts.ddn&view=violin&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F62-distribution-charts.ddn&view=violin&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/62-distribution-charts.ddn)

## Why use it?

Shape questions need shape tools — each of these shows what averages and even histograms smooth away.

## When it helps

Comparing distributions, checking normality, reading tails.

## How to read it

- The violin mirrors the density; the Q-Q compares against the theoretical line.

- Quantile dots are records, never a smoothed invention.

## What you need

- The values

- The comparison target (normal, or another group)

- The variant that answers your question

## Things to check

- Do not read a KDE bandwidth as data.

- Do not conclude normality from a pretty Q-Q alone.

**Scope of this diagram**

Declared kernels and quantiles from the records; no significance testing.

## Work with the converted example

- Open the viewer and select `violin`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Density / KDE variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F62-distribution-charts.ddn&view=density&mode=view)

- [Q-Q variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F62-distribution-charts.ddn&view=qq&mode=view)

- [Quantile dot variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F62-distribution-charts.ddn&view=quantiledot&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/distributions.html). Current contract: `ddn-next-1`, utility API 1.0.

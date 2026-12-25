![Quality control chart: Shows whether a process stays within its limits over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-quality-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Box plot conventions

Distribution summaries as boxes: median, quartiles, whiskers and outliers — Tukey and min/max conventions side by side.

[chart.quality@1](DDN-reference-profiles-chart-quality-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=boxplot&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=boxplot&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=boxplot&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Five numbers per group beat one average per group, every time.

## When it helps

Comparing spreads across groups or versions.

## How to read it

- The box is the middle half; whiskers follow the declared rule (1.5×IQR or min/max).

- Outlier dots are records, named by the rule that flagged them.

## What you need

- The groups

- The values per group

- The whisker convention

## Things to check

- Do not mix conventions without a label — switch variants to see why it matters.

- Do not read the median as the mean.

**Scope of this diagram**

Exact quartiles from the records; the R7 rule and outlier set are declared and tested.

## Work with the converted example

- Open the viewer and select `boxplot`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Min/max whisker variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=boxplot_minmax&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/boxplot.html). Current contract: `ddn-next-1`, utility API 1.0.

![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Statistical overlays (error bars, regression, loess)

Marks plus statistics: error bars on declared uncertainty, regression and loess lines fitted to the records.

[chart.basic@1](DDN-reference-profiles-chart-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F66-chart-overlays.ddn&view=regression&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F66-chart-overlays.ddn&view=regression&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F66-chart-overlays.ddn&view=regression&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/66-chart-overlays.ddn)

## Why use it?

The overlay separates the measured fact from the fitted model — and says which is which.

## When it helps

Reporting measurements with uncertainty or trend models.

## How to read it

- Points are records; the line is a model of them, named with its method.

- Error bars are declared ranges, not computed guesses — unless the view declares the computation.

## What you need

- The records

- The uncertainty per point (if any)

- The fit method

## Things to check

- Do not show a fit without naming its method.

- Do not let the line outrun the points it claims to summarise.

**Scope of this diagram**

Declared fits from declared data; no confidence interval is invented.

## Work with the converted example

- Open the viewer and select `regression`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Error bars variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F66-chart-overlays.ddn&view=errorbars&mode=view)

- [Loess variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F66-chart-overlays.ddn&view=loess&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/overlays.html). Current contract: `ddn-next-1`, utility API 1.0.

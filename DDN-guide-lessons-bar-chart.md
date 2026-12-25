![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

[Field guide](DDN-guide)  / Charts, distributions and measurement

# Bar chart — live records, keyed refresh

A data-bound bar chart over a records block: the records are the source, the chart is a projection of them.

[chart.basic@1](DDN-reference-profiles-chart-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F59-data-refresh.ddn&view=latency_chart&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F59-data-refresh.ddn&view=latency_chart&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F59-data-refresh.ddn&view=latency_chart&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/59-data-refresh.ddn)

## Why use it?

Show that the chart is generated from data you can replace — the supported live-dashboard pattern is a transactional record swap, not an image swap.

## When it helps

Any metric over categories where the numbers will change but the model must not.

## How to read it

- Bars read value against unit by category.

- The source data block is one summary away in the Files panel.

## What you need

- Category keys

- Numeric values with units

- A data block to own them

## Things to check

- Do not edit the picture when the data is wrong — edit the records.

- Do not reorder keyed records expecting identities to follow position.

**Scope of this diagram**

Bounded native marks and finite JavaScript arithmetic; refresh replaces records, never structure.

## Work with the converted example

- Open the viewer and select `latency_chart`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/bar-chart.html). Current contract: `ddn-next-1`, utility API 1.0.

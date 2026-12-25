![Table of records: Rows and columns of facts, shown as a plain table.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/table-records-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# Source-bound record table

Model records rendered as a literal rows-and-columns table — the data itself, formatted, not a chart.

[table.records@1](DDN-reference-profiles-table-records-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=record_table&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=record_table&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=record_table&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

Some reviews need the numbers, not the picture; the table is the honest projection.

## When it helps

Reconciliation, sign-off, or checking exact values a chart would round.

## How to read it

- Columns are the record fields, in declared order.

- Missing values print as missing — never zero-filled.

## What you need

- The records

- The columns and their order

- Units per numeric column

## Things to check

- Do not sort the table in the picture instead of the source.

- Do not read a formatted unit as a different unit.

**Scope of this diagram**

Presentation of declared records; no aggregation beyond what the view declares.

## Work with the converted example

- Open the viewer and select `record_table`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/record-table.html). Current contract: `ddn-next-1`, utility API 1.0.

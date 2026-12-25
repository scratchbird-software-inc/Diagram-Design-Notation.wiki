![Who is responsible: A grid showing who does, approves, advises and is told about each task.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-raci-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# RACI responsibility matrix

Who is Responsible, Accountable, Consulted and Informed for each deliverable, one letter per person per row.

[matrix.raci@1](DDN-reference-profiles-matrix-raci-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=raci&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=raci&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=raci&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

Accountability fails when it is shared; the matrix makes "exactly one A per row" something a validator can check.

## When it helps

Assigning work packages, approvals or escalation ownership.

## How to read it

- Read row by row: each deliverable needs exactly one A.

- R does the work, A answers for it, C is asked, I is told.

## What you need

- The deliverables

- The people

- The letters per cell

## Things to check

- Do not allow two As on one row.

- Do not confuse C (consulted before acting) with I (told after).

**Scope of this diagram**

Declared assignments with the one-accountable rule validated; the matrix does not enforce the work itself.

## Work with the converted example

- Open the viewer and select `raci`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/raci.html). Current contract: `ddn-next-1`, utility API 1.0.

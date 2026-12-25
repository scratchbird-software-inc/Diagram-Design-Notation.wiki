![Who may change what: A grid showing which part creates, reads, updates or deletes which data.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-crud-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# CRUD / data-access matrix

Which actor Creates, Reads, Updates and Deletes which entity — the access contract as a grid.

[matrix.crud@1](DDN-reference-profiles-matrix-crud-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=crud&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=crud&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=crud&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

Access questions get answered at the cell instead of in a meeting.

## When it helps

Permission reviews, API design, or onboarding to a data model.

## How to read it

- Read actor against entity: the letter is the permission.

- An empty row is an inaccessible entity — deliberate or defect?

## What you need

- The actors

- The entities

- The permissions per cell

## Things to check

- Do not write "admin" as the actor — name the role.

- Do not leave D without an owner for retention questions.

**Scope of this diagram**

Declared permissions only; the grid is documentation, not an enforcement point.

## Work with the converted example

- Open the viewer and select `crud`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/crud.html). Current contract: `ddn-next-1`, utility API 1.0.

![Case work, full: The full set of case-work symbols.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/cmmn-complete-1.svg)

[Field guide](DDN-guide)  / Standards families

# CMMN case model

A case: stages, tasks and milestones inside a case file, with sentries guarding what may start when.

[cmmn.complete@1](DDN-reference-profiles-cmmn-complete-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F83-cmmn-complete.ddn&view=v&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F83-cmmn-complete.ddn&view=v&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F83-cmmn-complete.ddn&view=v&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/83-cmmn-complete.ddn)

## Why use it?

Knowledge work does not flow in a straight line; CMMN models the available moves and their enabling conditions instead.

## When it helps

Cases — claims, incidents, applications — where order emerges from conditions, not a fixed route.

## How to read it

- The folder frame is the case; stages group the work; milestones are achievements, not tasks.

- Diamond sentries on an entry criterion say "this may start when …".

## What you need

- The case file items

- The stages and tasks

- The enabling conditions (sentries)

## Things to check

- Do not wire everything with sequence flow — CMMN's point is conditional availability.

- A milestone with no criterion is a hope, not a checkpoint.

**Scope of this diagram**

Declared case model with structural validation; no case-engine execution is claimed.

## Work with the converted example

- Open the viewer and select `v`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/cmmn-case.html). Current contract: `ddn-next-1`, utility API 1.0.

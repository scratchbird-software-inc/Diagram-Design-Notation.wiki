![Critical path: Finds the chain of tasks that sets the earliest finish date.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/pert-cpm-1.svg)

[Field guide](DDN-guide)  / Standards families

# PERT / CPM network

Activities as a dependency network with durations — the critical path read off the longest chain.

[pert.cpm@1](DDN-reference-profiles-pert-cpm-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F52-pert-cpm.ddn&view=plan&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F52-pert-cpm.ddn&view=plan&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F52-pert-cpm.ddn&view=plan&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/52-pert-cpm.ddn)

## Why use it?

Schedule risk lives on the critical path; the network makes "what slips the date" a computable question.

## When it helps

Project planning where dependencies, not calendars, drive the end date.

## How to read it

- Nodes/boxes are activities with durations; arrows are finish-to-start dependencies.

- The longest path is the critical one — any delay on it moves the end date one-for-one.

## What you need

- The activities with durations

- The dependencies between them

## Things to check

- Do not add a dependency to force a resource fit — that is a resource problem wearing a logic costume.

- A cycle in the network is a planning error, not a paradox.

**Scope of this diagram**

Declared network; path arithmetic follows the declared durations, estimation method is yours to document.

## Work with the converted example

- Open the viewer and select `plan`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/pert-cpm.html). Current contract: `ddn-next-1`, utility API 1.0.

![Data flow (circles): The same data-flow idea, drawn with circles instead of boxes.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/dfd-yourdon-1.svg)

[Field guide](DDN-guide)  / Processes, interactions and lifecycle

# Yourdon-style DFD

A data-flow diagram in the Yourdon idiom: circles for processes, open boxes for stores, named arrows for flows.

[dfd.yourdon@1](DDN-reference-profiles-dfd-yourdon-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=dfd_yourdon&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=dfd_yourdon&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fprojections%2Fviews.ddn&view=dfd_yourdon&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/projections/views.ddn)

## Why use it?

The idiom keeps flows honest: every arrow carries data, every process transforms some.

## When it helps

Classic systems analysis and documentation.

## How to read it

- Processes are verbs, stores are nouns at rest, entities are outside the system.

- Balancing: a decomposed process shows the same boundary flows as its parent.

## What you need

- The processes

- The stores and entities

- The flows with names

## Things to check

- Do not draw control signals as data flows.

- Do not decompose a process and lose a flow at the boundary.

**Scope of this diagram**

The Yourdon idiom as notation; balancing is a modeling discipline, not a validator here.

## Work with the converted example

- Open the viewer and select `dfd_yourdon`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/dfd-yourdon.html). Current contract: `ddn-next-1`, utility API 1.0.

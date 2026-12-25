![Business process: Shows a business process with tasks, choices and who does them.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/bpmn-basic-1.svg)

[Field guide](DDN-guide)  / Processes, interactions and lifecycle

# BPMN collaboration / message flow between pools

Two pools with their internal flows and the message flow between them: the classic BPMN collaboration picture.

[bpmn.basic@1](DDN-reference-profiles-bpmn-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F46-bpmn.ddn&view=collaboration&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F46-bpmn.ddn&view=collaboration&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F46-bpmn.ddn&view=collaboration&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/46-bpmn.ddn)

## Why use it?

Make cross-organisation communication explicit without pretending one party controls the other.

## When it helps

Whenever a process crosses an organisational boundary and responsibilities must stay visibly separate.

## How to read it

- Each pool owns its sequence flow; message flow only connects across pools.

- A message flow inside one pool is a modeling error, not a style choice.

## What you need

- The participants

- The messages exchanged, in order

- What each side does independently

## Things to check

- Do not draw sequence flow between pools.

- Do not hide a participant whose messages drive your process.

**Scope of this diagram**

Notation coverage only: no execution, simulation or choreography conformance is claimed by this render.

## Work with the converted example

- Open the viewer and select `collaboration`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/bpmn-collaboration.html). Current contract: `ddn-next-1`, utility API 1.0.

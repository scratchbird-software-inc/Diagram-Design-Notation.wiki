![Deployment diagram: Shows which software runs on which computer.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-deployment-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# UML deployment diagram

Nodes, devices and execution environments as 3D boxes, with artifacts deployed on them and communication paths between.

[uml.deployment@1](DDN-reference-profiles-uml-deployment-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F78-uml-deployment.ddn&view=main&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F78-uml-deployment.ddn&view=main&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F78-uml-deployment.ddn&view=main&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/78-uml-deployment.ddn)

## Why use it?

Deployment is where architecture meets hardware; the 3D-box idiom keeps it readable.

## When it helps

Documenting what runs on which machine or environment.

## How to read it

- Boxes inside boxes are nesting: an artifact has exactly one home node.

- Communication paths are structural links, not runtime traffic.

## What you need

- The nodes and devices

- The artifacts and their homes

- The paths between nodes

## Things to check

- Do not deploy an artifact to two homes without saying which is authoritative.

- Do not draw network traffic as deployment.

**Scope of this diagram**

UML deployment notation; middleware-specific models and topology discovery are out of scope.

## Work with the converted example

- Open the viewer and select `main`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Nested nodes variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F78-uml-deployment.ddn&view=nested&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/uml-deployment.html). Current contract: `ddn-next-1`, utility API 1.0.

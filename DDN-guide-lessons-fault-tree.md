![Fault tree: Works backwards from a failure to the causes that could produce it.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/fault-tree-1.svg)

[Field guide](DDN-guide)  / Standards families

# Fault tree and event tree

Top-down fault logic (AND/OR gates to basic events) and the forward event tree from an initiating event through safety functions.

[fault.tree@1](DDN-reference-profiles-fault-tree-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F53-fault-event-tree.ddn&view=fault&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F53-fault-event-tree.ddn&view=fault&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F53-fault-event-tree.ddn&view=fault&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/53-fault-event-tree.ddn)

## Why use it?

Safety arguments must be enumerable: every path to the hazard drawn, every barrier after the initiator named.

## When it helps

Hazard analysis, reliability reviews, safety-case documentation.

## How to read it

- Fault tree: read downward from the top event through gates to basic events; AND gates need all inputs, OR needs one.

- Event tree variant: read left to right — each branch point is a safety function succeeding or failing.

## What you need

- The top event / initiating event

- The gates and basic events

- The safety functions

## Things to check

- Do not hide a common cause in two "independent" branches.

- A basic event with no failure rate is a placeholder — mark it as one.

**Scope of this diagram**

Declared trees with gate-logic validation; probability quantification is out of scope unless declared.

## Work with the converted example

- Open the viewer and select `fault`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Event tree variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F53-fault-event-tree.ddn&view=event&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/fault-tree.html). Current contract: `ddn-next-1`, utility API 1.0.

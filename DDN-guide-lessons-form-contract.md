![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Requirements, governance and enterprise review

# Balanced process contract

Interfaces drawn with their declared state and the verification that keeps both sides balanced — the contract as a diagram.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F15-process-contracts.ddn&view=balanced&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F15-process-contracts.ddn&view=balanced&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F15-process-contracts.ddn&view=balanced&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/15-process-contracts.ddn)

## Why use it?

Integration defects are contract assumptions colliding; drawing the declared state on each side exposes the mismatch.

## When it helps

Interface design between systems or teams, especially asynchronous ones.

## How to read it

- Each side declares what it provides and expects; the verification marks say how balance is checked.

- A state declared on one side with no counterpart is the integration bug you just found early.

## What you need

- The interfacing parties

- The declared state per side

- The verification method

## Things to check

- Do not leave the verification method as "testing" — name the check.

- A balanced contract says nothing about latency; declare that separately.

**Scope of this diagram**

Declared contracts and verification intent; runtime conformance monitoring is out of scope.

## Work with the converted example

- Open the viewer and select `balanced`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/form-contract.html). Current contract: `ddn-next-1`, utility API 1.0.

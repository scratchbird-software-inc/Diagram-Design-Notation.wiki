![Function blocks: Shows control logic as blocks wired together.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/fbd-basic-1.svg)

[Field guide](DDN-guide)  / Standards families

# IEC 61131-3 function block diagram

Function blocks wired input-to-output: typed pins, feedback paths, the dataflow reading of control logic.

[fbd.basic@1](DDN-reference-profiles-fbd-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F100-fbd.ddn&view=d&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F100-fbd.ddn&view=d&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F100-fbd.ddn&view=d&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/100-fbd.ddn)

## Why use it?

Control engineers read dataflow, not ladder rails; the FBD is the same logic drawn as a circuit of blocks.

## When it helps

Process-control documentation, interlock logic, any block-and-wire control review.

## How to read it

- Blocks compute; pins are typed inputs and outputs; wires carry values left to right except feedback.

- Read feedback loops deliberately — they are state, and reviewers must find them.

## What you need

- The blocks and their types

- The pin connections

- The feedback paths

## Things to check

- Do not wire an output to an output.

- A feedback loop without a memory block is an algebraic loop — say where the state lives.

**Scope of this diagram**

Declared FBD with pin-type validation; no PLC compilation or scan-cycle simulation is performed.

## Work with the converted example

- Open the viewer and select `d`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/fbd.html). Current contract: `ddn-next-1`, utility API 1.0.

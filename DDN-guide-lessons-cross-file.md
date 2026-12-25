![UAF: strategy: Shows goals and the abilities needed to reach them.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uaf-strategic-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Cross-file traceability (UAF governance/operations)

A strategic-capabilities view whose model is split across files — traces resolve across file boundaries into one render.

[uaf.strategic@1](DDN-reference-profiles-uaf-strategic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F108-uaf-traceability.ddn&view=sv&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F108-uaf-traceability.ddn&view=sv&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F108-uaf-traceability.ddn&view=sv&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/108-uaf-traceability.ddn)

## Why use it?

Real architectures outgrow one file; the trace view proves references stay intact when the model is partitioned.

## When it helps

Multi-file models: governance in one file, operations in another, one view over both.

## How to read it

- The boxes and traces read exactly as a single-file view; the file boundary is invisible in the render.

- Imports in the source declare which file supplies which elements.

## What you need

- The main source file and its included files

- Qualified cross-file references

- The intended trace relationships

## Things to check

- External references require the target file and its name, separated by ::.

- An included file retains its name scope; loading order never selects a target.

**Scope of this diagram**

Cross-file references resolved at render time; no external repository or versioning semantics are implied.

## Work with the converted example

- Open the viewer and select `sv`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/cross-file.html). Current contract: `ddn-next-1`, utility API 1.0.

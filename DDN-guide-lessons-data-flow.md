![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Processes, interactions and lifecycle

# Data-flow diagram (Yourdon/Gane–Sarson idiom)

Processes, data stores and external entities with the flows between them: where data moves, not who decides.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F11-data-flow.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F11-data-flow.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F11-data-flow.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/11-data-flow.ddn)

## Why use it?

DFDs expose missing flows and orphan stores that a task diagram never shows.

## When it helps

Mapping information movement through a system before deciding on implementation.

## How to read it

- Every arrow is data in motion, labeled with what it carries.

- Stores are data at rest; a store nobody reads is a question, not a fact.

## What you need

- The processes

- The stores

- The flows and their contents

## Things to check

- Do not draw control flow — arrows carry data, not instructions.

- Do not let a process have inputs but no outputs.

**Scope of this diagram**

Flow documentation; no simulation of the data actually moving.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/data-flow.html). Current contract: `ddn-next-1`, utility API 1.0.

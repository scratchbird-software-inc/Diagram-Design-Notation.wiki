![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Document and embedded-object schema

A document model: nested objects, arrays and embedded structures with their containment rules.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F05-documents.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F05-documents.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F05-documents.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/05-documents.ddn)

## Why use it?

Tree-shaped data needs its own contract — tables of one row type do not describe nesting.

## When it helps

Designing JSON documents, message payloads, or any hierarchical record.

## How to read it

- Containment reads top-down: each level owns the fields below it.

- Arrays are plural by contract, not by current length.

## What you need

- The nesting levels

- Which fields are arrays

- Required-versus-optional per node

## Things to check

- Do not flatten a tree into parallel tables just because it feels relational.

- An optional node with required children is usually a modeling mistake.

**Scope of this diagram**

Structural contract only; no validation engine runs against live documents.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/documents.html). Current contract: `ddn-next-1`, utility API 1.0.

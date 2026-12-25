![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Physical representation and datatype documentation

SQL objects with their dependencies: which view reads which table, which table feeds which report.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F04-sql-dependencies.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F04-sql-dependencies.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F04-sql-dependencies.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/04-sql-dependencies.ddn)

## Why use it?

Know the blast radius of a schema change before you make it.

## When it helps

Impact analysis before renaming, splitting or dropping database objects.

## How to read it

- Arrows point from a definition to the objects that consume it.

- A shared lookup table with many consumers is a deliberate coupling, not an accident.

## What you need

- The object inventory

- Read/write relationships between objects

- Ownership per object

## Things to check

- Do not treat a missing arrow as proof of no dependency — dynamic SQL and applications are outside the model until declared.

- Do not delete a consumer from the diagram to make a change look safe.

**Scope of this diagram**

Declared dependencies only; runtime introspection of a live database is out of scope.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/physical-model.html). Current contract: `ddn-next-1`, utility API 1.0.

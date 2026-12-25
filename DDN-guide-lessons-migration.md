![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Current-to-target mapping

A migration map: current-state elements to target-state elements, with the transformation for each.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F20-migration.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F20-migration.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F20-migration.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/20-migration.ddn)

## Why use it?

Migrations fail on unmapped items — the map is the proof nothing is silently dropped.

## When it helps

Any system, schema or platform migration.

## How to read it

- Every current element has exactly one fate: migrated, transformed, retired or deferred.

- A "temporary" parallel run is a phase with an exit date.

## What you need

- The current inventory

- Target elements

- The fate and transformation of each

## Things to check

- Do not leave an item unmapped because it is awkward.

- Do not start the move before every row has a fate.

**Scope of this diagram**

Mapping documentation; the migration itself is not executed from this view.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/migration.html). Current contract: `ddn-next-1`, utility API 1.0.

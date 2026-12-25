![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Logical relational schema

Tables and references at design level: keys, cardinalities and which table owns a fact — still no storage engine decisions.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F03-relational.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F03-relational.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F03-relational.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/03-relational.ddn)

## Why use it?

Move from business nouns to a checkable structure: every relationship now has a home and a direction.

## When it helps

After the conceptual ER pass, before physical naming, indexing and platform choices.

## How to read it

- Each box is a table; read keys first, then the reference arrows from foreign key to primary key.

- Crow's-foot marks state how many children a parent may have — claims, not constraints enforced here.

## What you need

- The entity list from the conceptual model

- Candidate keys per table

- Ownership rules for every relationship

## Things to check

- Do not put a foreign key on both sides.

- A many-to-many without a join table hides a missing entity.

**Scope of this diagram**

Logical only: datatypes, indexes and platform types are declared in the physical model, not here.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Compact notation](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F03-relational.ddn&view=compact&mode=view)

- [Neo look](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F03-relational.ddn&view=neo&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/relational.html). Current contract: `ddn-next-1`, utility API 1.0.

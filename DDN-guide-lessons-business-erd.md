![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Conceptual business ER diagram

Entities and the relationships between them at business level: names and cardinalities, no storage design.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F02-business-erd.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F02-business-erd.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F02-business-erd.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/02-business-erd.ddn)

## Why use it?

Agree on the things the business tracks before any schema discussion; the diagram is the vocabulary contract.

## When it helps

Early domain workshops and any review where business stakeholders must confirm scope without reading SQL.

## How to read it

- Entities are nouns; relationships are verbs with cardinality marks.

- Participation marks (zero/one/many) are claims about the domain, not constraints enforced here.

## What you need

- The entities the business names

- How they relate, in business words

- Rough cardinalities

## Things to check

- Do not start assigning datatypes here — that is the logical/physical stage.

- A relationship without a business-readable verb is usually a missing entity.

**Scope of this diagram**

Conceptual only: no keys, types or indexes are decided by this view.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/business-erd.html). Current contract: `ddn-next-1`, utility API 1.0.

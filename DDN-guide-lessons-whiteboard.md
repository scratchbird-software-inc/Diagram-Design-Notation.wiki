![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Whiteboard / discovery sketch

A preliminary map of named concepts and their relationships. An unspecified object deliberately leaves storage technology and detailed structure undecided; it is not an undocumented SQL table.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F01-whiteboard.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F01-whiteboard.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F01-whiteboard.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/01-whiteboard.ddn)

## Why use it?

Use this to expose disagreements about vocabulary before implementation choices obscure them. A shared sketch provides stable identities that can acquire fields, domains and deployment details later.

## When it helps

Start an unfamiliar project or facilitate a meeting where participants need to agree on the important things before they agree on keys and types.

## How to read it

- Read the nouns in the boxes first.

- Read each connecting verb as an assertion, not as an enforced foreign key.

- An unselected element is out of scope for this sketch, not deleted from the model.

## What you need

- Names understood by the participants

- Relationship meanings and direction

- Questions that have not been settled

## Things to check

- Do not infer a table from every rectangle.

- Do not treat proximity, colour, or a crossed line as a new fact.

**Scope of this diagram**

This is an explanatory model, not an executed business system. A successful render does not establish implementation effectiveness or independent approval.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/whiteboard.html). Current contract: `ddn-next-1`, utility API 1.0.

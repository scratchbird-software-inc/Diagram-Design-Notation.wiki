![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Hierarchies, maps and symbol libraries

# Isometric architecture view

A platform architecture drawn as an isometric block map: tiers as slabs, systems as blocks on them.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F73-iso-architecture.ddn&view=iso_map&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F73-iso-architecture.ddn&view=iso_map&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F73-iso-architecture.ddn&view=iso_map&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/73-iso-architecture.ddn)

## Why use it?

The iso view reads like a model of the estate — useful when the audience thinks in buildings, not boxes.

## When it helps

Poster architecture overviews and onboarding decks.

## How to read it

- Slabs are tiers; blocks on a slab are its systems; connectors still carry the declared relations.

- The same model renders flat elsewhere — the geometry is a view choice, not data.

## What you need

- The tiers and systems

- The relations between them

## Things to check

- Do not let occlusion hide a system — rotate the narrative, not the truth.

- Iso is for orientation; detail reviews belong on the flat view.

**Scope of this diagram**

An isometric projection of the declared model; placement on slabs is declared, not inferred.

## Work with the converted example

- Open the viewer and select `iso_map`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/iso-graph.html). Current contract: `ddn-next-1`, utility API 1.0.

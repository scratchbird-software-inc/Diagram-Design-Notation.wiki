![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Drill-down linked views

An overview whose elements declare links into a detail view — navigation as part of the model, not the tooling.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F90-drilldown.ddn&view=overview&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F90-drilldown.ddn&view=overview&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F90-drilldown.ddn&view=overview&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/90-drilldown.ddn)

## Why use it?

Reviewers get lost when "see the detail diagram" is a sentence in an email; a declared link is checkable.

## When it helps

Any two-level architecture: estate overview plus per-system details.

## How to read it

- Elements carrying a link are the doorways; the variant is one of the targets.

- The overview stays stable while details evolve underneath it.

## What you need

- The overview elements

- The detail views

- The declared links between them

## Things to check

- Do not link to a view that does not exist — diagnostics catch it, reviews should not have to.

- Keep the overview to orientation; detail belongs in the target.

**Scope of this diagram**

Declared links resolved at render/publication time; no hyperlink protocol beyond the documents is implied.

## Work with the converted example

- Open the viewer and select `overview`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Detail variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F90-drilldown.ddn&view=detail&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/linked-views.html). Current contract: `ddn-next-1`, utility API 1.0.

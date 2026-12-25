![Story map: Lays out what a user does, step by step, with the work under each step.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-storymap-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# Story map

A story map: user activities across the top, stories beneath, releases sliced horizontally.

[matrix.storymap@1](DDN-reference-profiles-matrix-storymap-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F36-story-map.ddn&view=storymap&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F36-story-map.ddn&view=storymap&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F36-story-map.ddn&view=storymap&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/36-story-map.ddn)

## Why use it?

It keeps the walking skeleton visible while the backlog grows.

## When it helps

Release planning for a user-facing product.

## How to read it

- Top row is the user's day; below is what we build, sliced by release.

- A story above the release line ships; below it waits.

## What you need

- The activities

- The stories under each

- The release slices

## Things to check

- Do not slice releases by component — slice by user outcome.

- Do not let the top row become a feature list.

**Scope of this diagram**

Declared map content; no estimation or velocity is computed.

## Work with the converted example

- Open the viewer and select `storymap`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/story-map.html). Current contract: `ddn-next-1`, utility API 1.0.

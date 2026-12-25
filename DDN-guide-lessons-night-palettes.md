![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Night and low-light palettes

The same sheet rendered in the night and dark themes across looks — palettes built for projection and low-light rooms.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flooks.ddn&view=classic_night&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flooks.ddn&view=classic_night&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flooks.ddn&view=classic_night&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/gallery/src/looks.ddn)

## Why use it?

A diagram projected in a dark room inverts its reading: the night palette keeps contrast where the eye expects it.

## When it helps

Ops-room displays, evening reviews, any projected reading in low light.

## How to read it

- Switch variants: the model is identical; ink, surface and accent move to the night scale.

- Contrast pairs stay deliberate — night is a designed palette, not an inverted filter.

## What you need

- The model

- The theme declaration on the view

## Things to check

- Do not screenshot a day palette into a night deck — declare the theme and re-render.

- Theme is view-level; a mixed-theme document is a deliberate choice, say so.

**Scope of this diagram**

The built-in theme scales (default, neutral, dark, night, forest, base); custom palettes are a publication-format concern.

## Work with the converted example

- Open the viewer and select `classic_night`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Hand-drawn night variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flooks.ddn&view=handdrawn_night&mode=view)

- [Neo night variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flooks.ddn&view=neo_night&mode=view)

- [Classic dark variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fgallery%2Fsrc%2Flooks.ddn&view=classic_dark&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/night-palettes.html). Current contract: `ddn-next-1`, utility API 1.0.

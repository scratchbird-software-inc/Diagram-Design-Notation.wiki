![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Pinned placement — anchors in an automatic layout

Automatic placement with declared anchors: the pinned elements hold their positions, the algorithm places everything else around them.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Flive%2Fpinned-patterns.ddn&view=circular&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Flive%2Fpinned-patterns.ddn&view=circular&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Flive%2Fpinned-patterns.ddn&view=circular&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/live/pinned-patterns.ddn)

## Why use it?

Real diagrams have landmarks ("the customer is always top-left"); pins say which positions are intentional and which are computed.

## When it helps

Any layout where some positions carry meaning — geography, org convention, reader habit.

## How to read it

- The pinned elements are the fixed points; every other position derives from the algorithm working around them.

- Switch variants to see the same pins honoured by different algorithms.

## What you need

- The model

- The pin declarations

- The algorithm that works around them

## Things to check

- Do not pin everything — that is the manual algorithm wearing a costume.

- A pin that contradicts the reading order fights the reader, not the engine.

**Scope of this diagram**

Declared pins honoured by the placement engine; pixel-perfect composition belongs to the manual algorithm.

## Work with the converted example

- Open the viewer and select `circular`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [One pin variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Flive%2Fpinned-patterns.ddn&view=single_pin&mode=view)

- [Organic with fixed core variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Flive%2Fpinned-patterns.ddn&view=organic&mode=view)

- [Fit-to-grid around pins variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Flive%2Fpinned-patterns.ddn&view=fit_grid&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/pinned-placement.html). Current contract: `ddn-next-1`, utility API 1.0.

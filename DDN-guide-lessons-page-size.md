![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Publication — page size, fit and minimum text

The same semantic model published two ways: an A4 page with explicit minimum text size, and a content-sized screen render.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F13-publication.ddn&view=paper&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F13-publication.ddn&view=paper&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F13-publication.ddn&view=paper&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/13-publication.ddn)

## Why use it?

The publication block is the contract with the reader's medium — the engine warns instead of shipping unreadable text.

## When it helps

Anything leaving the screen: print packs, PDF reports, ISO-style documentation sets.

## How to read it

- The paper variant fits the model to A4 and declares the smallest text allowed; the screen variant sizes to content.

- Overflow is a diagnostic, not a silent crop — read the warnings before exporting.

- Headers, footers, borders and backgrounds live in the same publication block (see the Publication chrome chapter), and --content-size forces the content-sized form for one render without editing the source.

## What you need

- The model

- The publication declaration (size, fit, orientation, minimum text)

## Things to check

- Do not raise the scale by shrinking text below the declared minimum — split the view instead.

- A fit: none choice means you own the extents; check the page in the export, not the preview.

**Scope of this diagram**

Declared publication rules with overflow/minimum-text diagnostics; print-driver behaviour is outside the model.

## Work with the converted example

- Open the viewer and select `paper`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Content-sized variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F13-publication.ddn&view=screen&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/page-size.html). Current contract: `ddn-next-1`, utility API 1.0.

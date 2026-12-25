![Network: Shows computers, links and the devices between them.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/network-basic-1.svg)

[Field guide](DDN-guide)  / Hierarchies, maps and symbol libraries

# Vendor icon pack (Tabler)

The Tabler open icon set applied to a small system map — one of the bundled packs, shown end to end.

[network.basic@1](DDN-reference-profiles-network-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F106-tabler-icons.ddn&view=net&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F106-tabler-icons.ddn&view=net&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F106-tabler-icons.ddn&view=net&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/106-tabler-icons.ddn)

## Why use it?

A neutral, consistent stroke set keeps mixed-vendor diagrams from becoming logo soup.

## When it helps

Documentation where vendor-neutral symbols are policy or good taste.

## How to read it

- Each node declares its Tabler glyph by name; the pack ships in the runtime.

- Stroke weight and sizing follow the publication format, not the icon source.

## What you need

- The elements

- The glyph names from the pack

## Things to check

- Do not hardcode pixel assumptions — the publication format owns sizing.

- A missing glyph name fails the render; check diagnostics before blaming layout.

**Scope of this diagram**

The bundled Tabler subset as declared in the registry; upstream set changes are not tracked live.

## Work with the converted example

- Open the viewer and select `net`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/icons-vendor.html). Current contract: `ddn-next-1`, utility API 1.0.

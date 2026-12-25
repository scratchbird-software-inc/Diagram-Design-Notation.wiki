![Network: Shows computers, links and the devices between them.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/network-basic-1.svg)

[Field guide](DDN-guide)  / Hierarchies, maps and symbol libraries

# Icon pack symbols in a network

A network drawn with the bundled icon packs: devices and services rendered as recognisable symbols instead of boxes.

[network.basic@1](DDN-reference-profiles-network-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F98-icons.ddn&view=net&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F98-icons.ddn&view=net&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F98-icons.ddn&view=net&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/98-icons.ddn)

## Why use it?

Ops readers find a router icon faster than a labelled rectangle — recognition beats reading at incident time.

## When it helps

Infrastructure diagrams for audiences who know the vendor/icon vocabulary.

## How to read it

- Icons are declared per element; the node still carries its label and relations.

- Count from the catalogue: the icon packs ship with the runtime, nothing loads remotely.

## What you need

- The elements

- The icon choice per element

- The relations

## Things to check

- Do not mix metaphors (cloud icon for an on-prem box) to fill space.

- An icon does not replace the label — exports and search read the label.

**Scope of this diagram**

Bundled icon packs only (count from facts.json); custom icons are a publication choice, not assumed.

## Work with the converted example

- Open the viewer and select `net`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/icons.html). Current contract: `ddn-next-1`, utility API 1.0.

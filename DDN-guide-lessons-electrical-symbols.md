![Network: Shows computers, links and the devices between them.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/network-basic-1.svg)

[Field guide](DDN-guide)  / Hierarchies, maps and symbol libraries

# Electrical schematic symbol library

Schematic symbols on one sheet: sources, switches, protection and loads as drawn in electrical documentation.

[network.basic@1](DDN-reference-profiles-network-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F105-electrical-symbols.ddn&view=sch&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F105-electrical-symbols.ddn&view=sch&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F105-electrical-symbols.ddn&view=sch&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/105-electrical-symbols.ddn)

## Why use it?

Electrical reviews fail on ambiguous glyphs; the sheet fixes the project vocabulary.

## When it helps

Reference while drawing or reviewing single-line and schematic diagrams.

## How to read it

- Symbols are labelled by function; connection points are where wires attach in a real schematic.

- Read the sheet alongside the ladder chapter for the logic view of the same domain.

## What you need

- None — this is a reference sheet

## Things to check

- Do not mix IEC and ANSI glyph families on one drawing.

- A symbol without terminal points cannot be wired — decoration is not connection.

**Scope of this diagram**

Common-practice schematic symbols for documentation; standards certification of the set is not claimed.

## Work with the converted example

- Open the viewer and select `sch`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/electrical-symbols.html). Current contract: `ddn-next-1`, utility API 1.0.

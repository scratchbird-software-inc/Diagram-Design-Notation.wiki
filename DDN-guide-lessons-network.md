![Network: Shows computers, links and the devices between them.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/network-basic-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Network/system topology

The physical/logical topology: hosts, buses and racks and how they attach.

[network.basic@1](DDN-reference-profiles-network-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F54-network-diagram.ddn&view=lan&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F54-network-diagram.ddn&view=lan&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F54-network-diagram.ddn&view=lan&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/54-network-diagram.ddn)

## Why use it?

Outages are read on topology first; this is the page you open at 3 a.m.

## When it helps

Infrastructure documentation and change windows.

## How to read it

- Attachments declare where a host lives; the bus is shared, the rack is contained.

- A host drawn without its attachment contract is decoration.

## What you need

- The hosts and buses

- Attachment contracts

- Redundancy notes

## Things to check

- Do not draw the redundant path if you have not verified it exists.

- Do not mix logical and physical layers without a label.

**Scope of this diagram**

Topology documentation; no monitoring or reachability is computed.

## Work with the converted example

- Open the viewer and select `lan`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/network.html). Current contract: `ddn-next-1`, utility API 1.0.

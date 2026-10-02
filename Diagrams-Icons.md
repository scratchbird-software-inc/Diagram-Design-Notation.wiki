# Icon libraries

Icons make a diagram read at a glance: a cloud for the network, a server for the box it runs on, a database for the store. DDN's **icon-library mechanism** binds named SVG icon sets to element kinds — so the right symbol just appears — and lets you pin a specific icon on any node.

![A network diagram with bound icons rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-98-icons.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## How it works

- **Packs** are named sets of simple SVG icons shipped as single JSON documents (the open `ddn-icon-pack@1` format). Seven packs ship with DDN — [network](Symbols-Network), [VSM](Symbols-VSM), [P&ID](Symbols-PID), [electrical](Symbols-Electrical), [Tabler](Symbols-Tabler) and [Iconoir](Symbols-Iconoir) symbols — plus the original generic demo set (`generic-demo@1`). Browse them all in the [icon pack viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/icons/index.html). (For detailed presentation illustrations rather than stroke icons, see the [art pack viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/icons/art.html) and [presentation diagrams](Diagrams-Presentation).)
- **Default binding**: an icon entry can name the kinds it belongs to — the network library binds cloud to the network bus, switch to switches, server to servers, database to racks; the VSM library binds its artwork to the VSM kinds. Draw those kinds and the icon just shows up inside the node.
- **Per-node override**: `x_icon: { library: "pid-common@1", icon: "valve-control" }` on any node draws that icon there instead.

## Safety first

Icon assets are user-supplied SVG rendered straight into the page, so every asset is **sanitized before it can render**: no scripts, no `foreignObject`, no event handlers, no external references of any kind (no hrefs, images or remote fonts), and a 20 KiB size cap per icon. Icons must inline everything they need.

## What about vendor packs?

**Cisco, AWS, Azure and GCP icon packs are explicitly excluded for now.** Their artwork is licensed material and the licensing diligence is a separate task — the mechanism is built so a reviewed pack can drop in later. Today: four agent-drawn common-practice libraries (compliance against the governing standards pending document review), the generic demo set, and your own assets under the same sanitization rules.

## What icon libraries don't do here

No vendor artwork, no remote icon fetching, no icon-font support. Everything renders from local, sanitized SVG.

## More like this

- [Network diagrams](Diagrams-Networks) · [the element reference](Ref-Element-reference)

## Shipped libraries

Four production symbol libraries ship with DDN, each with a full symbol table:

- [Network symbols](Symbols-Network) — generic infrastructure glyphs (20 icons)
- [VSM symbols](Symbols-VSM) — value-stream mapping artwork (16 icons)
- [P&ID symbols](Symbols-PID) — ISA-5.1-style common set (36 icons)
- [Electrical symbols](Symbols-Electrical) — IEC 60617-style common set (32 icons)
- [Tabler pack](Symbols-Tabler) — curated MIT infrastructure selection (50 icons)
- [Iconoir pack](Symbols-Iconoir) — curated MIT infrastructure & development selection (49 icons)
- **General pack** (`ddn-pack-general@1`) — 121 everyday MIT icons for end users, browsable in the designer's icon picker

All eight ship as open **ddn-icon-pack@1** documents — see [the icon pack specification](Guide-Icon-packs) for the format, the safety rules, and how to author and register your own pack. The agent-drawn sets are common-practice renderings — compliance against the governing standards is pending document review — and vendor packs remain excluded pending licensing diligence.

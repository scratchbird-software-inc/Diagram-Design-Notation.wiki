# Icon libraries

Icons make a diagram read at a glance: a cloud for the network, a server for the box it runs on, a database for the store. DDN's **icon-library mechanism** binds named SVG icon sets to element kinds — so the right symbol just appears — and lets you pin a specific icon on any node.

![A network diagram with bound icons rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-98-icons.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## How it works

- **Libraries** are named sets of simple SVG icons. A built-in generic demo set (`generic-demo@1`) ships with DDN: cloud, server, database, user.
- **Default binding**: an icon entry can name the kinds it belongs to — the demo set binds cloud to the network bus, server to servers, database to racks. Draw those kinds and the icon just shows up inside the node.
- **Per-node override**: `x_icon: { library: "generic-demo@1", icon: "user" }` on any node draws that icon there instead.

## Safety first

Icon assets are user-supplied SVG rendered straight into the page, so every asset is **sanitized before it can render**: no scripts, no `foreignObject`, no event handlers, no external references of any kind (no hrefs, images or remote fonts), and a 20 KiB size cap per icon. Icons must inline everything they need.

## What about vendor packs?

**Cisco, AWS, Azure and GCP icon packs are explicitly excluded for now.** Their artwork is licensed material and the licensing diligence is a separate task — the mechanism is built so a reviewed pack can drop in later. Today: the generic demo set, and your own assets under the same sanitization rules.

## What icon libraries don't do here

No vendor artwork, no remote icon fetching, no icon-font support. Everything renders from local, sanitized SVG.

## More like this

- [Network diagrams](Diagrams-Networks) · [the element reference](Ref-Element-reference)

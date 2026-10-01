# Icon packs — the open specification

DDN symbols ship in **icon packs**: single, self-contained JSON documents that pair a manifest (identity, license, attribution, source) with a set of inline stroke-SVG icons. The format — `ddn-icon-pack@1` — is specified openly in [specification chapter 49](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/specification/49-icon-packs.html) with a [JSON schema](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/schemas/icon-pack.schema.json), written so any tool can produce or consume packs, not just DDN's own runtime.

> **Browse them all:** the [icon pack viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/icons/index.html) lists every installed pack with per-icon previews at 16/24/32/48 px, search across names, tags and kinds, and click-to-copy `x_icon` references. The tool's icon picker (inspector → *Browse icons…*) links straight to it.

## What's in a pack

- **Manifest** — `id` (`name@major`, e.g. `acme-symbols@1`), `name`, semantic `version`, `license` (SPDX), `attribution`, `source`, and the full `licenseText` whenever the license demands redistribution (MIT packs ship it).
- **Grid** — one square grid and one stroke width per pack, so every icon reads as one family. The shipped convention is 24×24 at 1.5–2 stroke.
- **Icons** — each with a hyphenated `id`, a `name`, the inline `svg` (≤ 20 KiB), optional default-binding `kinds`, and free-form `tags`.

## The safety rules (normative)

Every icon — shipped or third-party — is rejected before rendering if it contains scripts, `foreignObject`, event handlers, or external references of any kind (`href`, `url()`, remote fonts, images), or exceeds 20 KiB. Icons must inline everything they need. A pack with one unsafe icon fails as a whole.

## Binding

- An icon entry can name **default kinds** — draw that kind and the icon appears automatically. Pack registration order is precedence (first match wins), so specific packs register before generic ones.
- `x_icon: { library: "acme-symbols@1", icon: "server" }` pins an exact icon on any node.
- Unknown references are errors, never silent fallbacks.

## Loading your own pack at runtime

Hosts register packs through the public API — validated and sanitized exactly like shipped packs:

```js
DDNLive.registerIconPack(pack);          // DDN-PJ206 on a bad manifest, DDN-PJ207 on unsafe SVG
DDNLive.hostIconPacks();
DDNLive.unregisterIconPack('acme-symbols@1');
```

Host packs append after the shipped packs, so they never shadow built-in defaults accidentally. Removing or renaming icons means a new pack id (`acme-symbols@2`) — existing diagrams keep rendering exactly as authored.

## The shipped packs

- [Network symbols](Symbols-Network) (20) · [VSM symbols](Symbols-VSM) (16) · [P&ID symbols](Symbols-PID) (36) · [Electrical symbols](Symbols-Electrical) (32) — agent-drawn, GPL, common-practice artwork pending standards document review
- [Tabler pack](Symbols-Tabler) (50) · [Iconoir pack](Symbols-Iconoir) (49) — curated MIT-licensed selections with license texts in their manifests
- `generic-demo@1` (4) — the original mechanism demo set

Vendor packs (Cisco/AWS/Azure/GCP) remain excluded pending licensing diligence.

## More like this

- [Icon diagrams](Diagrams-Icons) · [the element reference](Ref-Element-reference)

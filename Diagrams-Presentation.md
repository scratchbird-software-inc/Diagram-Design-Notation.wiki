# Presentation diagrams (illustration art packs)

## 1. What it is

A presentation diagram uses **detailed illustrations** — people, buildings, servers, racks, vehicles — instead of notation symbols, the way a slide deck or a Visio drawing does. The illustrations come from an **art pack** (`ddn-art-pack@1`, [specification chapter 50](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/specification/50-art-packs.html)), and relations glue to **declared connection anchors** on the artwork, exactly like connectors snapping to a shape's connection points in a presentation tool.

![Presentation-style storefront architecture with illustrated nodes](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-110-presentation-architecture.svg)

## 2. What it's for

Stakeholder communication: executive overviews, sales material, training decks — any audience that reads a picture of a factory faster than a rectangle labelled *factory*. The model underneath stays a real DDN model; only the rendering is illustrative.

## 3. Why this one and not another one

- **Art pack vs [icon pack](Guide-Icon-packs):** icons are 24×24 stroke symbols on a shared grid — notation furniture. Art is full-colour illustration with arbitrary viewBoxes. If the drawing should read as engineering notation, use icons; if it should read as a slide, use art.
- **Art vs inline images:** artwork is never pasted into the model. The model binds a pack item (`x_art`), the pack installs per host, and a host without the pack draws an honest dashed placeholder — never a broken image.

## 4. Make it yourself

The shipped pack is `presentation-devices@1` — 44 items (computers, servers, network gear, buildings, people, plus a few general props), every one CC0/public domain from Wikimedia Commons or freesvg.org, with per-item provenance inside the pack. It is an opt-in download, **never inlined into the tools**.

**Find the artwork:** the [art pack viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/icons/art.html) browses every item with a large preview, tags, anchor count, and a click-to-copy `x_art` snippet (stroke icons have their own [icon pack viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/icons/index.html)). The website [reference section](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/) points there too — art packs are illustrations, not kinds, so they are not listed as kinds themselves.

Render the shipped example with it:

```sh
node notation/cli/cli.js render website/examples/basics/110-presentation-architecture.ddn \
  --view overview \
  --pack standard/registry/art-packs/presentation-devices__1.json
```

Bind artwork to any node:

```
object app "Application server" {
    kind: application;
    x_art: { library: "presentation-devices@1", item: "server" };
}
```

## 5. Connection anchors

Every art item declares `anchors` — at minimum the four side anchors `north`, `east`, `south`, `west` (viewBox coordinates), plus any number of named points. The router uses them:

- A body endpoint lands **exactly** on its side's anchor — the line visibly touches the artwork, not an abstract box edge.
- A `port` member whose name matches an anchor snaps to that anchor (declare `ports { uplink "Uplink"; }` and point a relation at `@node.uplink`).

## 6. Rules that keep it honest

- **Placeholders, never errors.** An unresolvable `x_art` (pack not registered, unknown item) draws a dashed box naming the missing reference. A shared `.ddn` file renders everywhere.
- **Sanitization.** Same gate as icons (DDN-PJ206/PJ207): no scripts, `foreignObject`, handlers, or external references; 64 KiB per item. Internal fragment references (`url(#…)`) are fine.
- **License gate.** Every item's license is verified at curation time and recorded in the pack's `provenance` (title, author, license, source URL, retrieval date). unDraw was evaluated and rejected — its license forbids redistribution as an asset library. See `NOTICE.md`.

## 7. Where it breaks down

- **Tools don't carry the pack.** The viewer/designer render placeholders for art nodes today; register packs via the API or use the CLI `--pack` flag for full renders.
- **44 items is a starter shelf.** Author your own pack per chapter 50 when the shelf runs out — the format is one JSON file.

## 7a. Adding items

The format is a single JSON document: manifest (id `lowercase-name@N`, name, semantic version, license, attribution, source) plus `items` — each with `id`, `name`, inline `svg` (≤ 64 KiB, arbitrary viewBox), the four required side anchors in viewBox coordinates (plus optional named points), and mandatory per-item **provenance** (title, author, license, source URL, retrieval date). The hard gate is licensing: verify every item's terms at curation time — CC0 / public domain preferred; unverifiable items do not ship. Registration sanitizes exactly like icons (DDN-PJ206/PJ207). The repository carries the curation and assembly tooling (`tools/curate-art.mjs`, `tools/fetch-art-candidates.mjs`, `tools/fetch-art-freesvg.mjs`, `tools/review-art-freesvg.mjs`, `tools/build-art-pack.mjs`), the [specification](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/specification/50-art-packs.html) is the normative format, and the [developer guide](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/docs/developers/icon-packs.html) has the full how-to.

## 8. See also

- [Icon packs](Guide-Icon-packs) — the 24×24 stroke-symbol sibling format.
- [Art pack viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/icons/art.html) — browse every item, copy the `x_art` reference.
- [Layout and appearance](Guide-Layout-and-appearance) — routing in general.
- [Field Guide](Guide-Field-Guide) — the *Presentation diagrams* technique chapter.

# Layout and appearance — making it look right

DDN draws well by default. This guide is about the 10% of the time you want to steer — and the golden rule for doing it without regret: **hint before you pin, pin as little as possible.** The layout engine re-heals around every edit; every hard pin is a spot that stops healing.

## The steering wheel, from gentlest to firmest

### 1. Spacing (one word)

`spacing: tight|normal|loose|expanded;` on the view scales all the gaps. Ninety percent of "it feels cramped" is this one line. ([Live spacing examples](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/60-spacing-hints.ddn&mode=explore).)

### 2. Layout algorithm and direction

`layout { algorithm: layered; direction: right; gap: 70px; }` — pick the *shape* of the drawing: `layered` for flows and DAGs, `grid` for atlases, `tree` (with `root:`/`hierarchy:`) for org charts, `mindmap`, `organic`… `direction` orients it; `gap`/`row_gap` tune the breathing room. Raise the gap before you reach for pins — that's the hint that fixes most crowding with zero maintenance cost.

### 3. Route hints (steer the lines, not the boxes)

`route @flow.r3 { source_side: south; }` — leave this relation by the bottom edge, please. Also: `via:` waypoints, `callout:` label position, per-relation `routing: orthogonal|straight|curved` with curve controls. Routes never change *what* connects, only how it travels. Prefer these over `place` when only crossings bother you. If a `via` hint is unsafe, the default `repair` policy recomputes it with a note (`DDN-LW02`); `strict` rejects it outright (`DDN073`/`DDN213`).

### 4. Place pins (the last resort)

`place @flow.intake { at: [0px, 0px]; }` — a hard position. Pins must not overlap (`DDN204`), and every pin is a promise to maintain that spot through every future edit. In the tool, the **Drag pins** toggle writes these for you when you drag a box — handy for the two or three elements that truly must sit somewhere specific.

## Routing and crossings

Routing picks how lines travel: orthogonal (right angles — the engineering look), straight, or curved (with `curve_tension`/`curve_radius`). Crossings get their own control — including little "jump" hops so crossing lines read as *passing over*, never as connecting. Crossings are not connections; the routing controls keep that obvious on dense diagrams ([live routing comparison](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/18-routing-comparison.ddn&mode=explore)).

## The look: palettes, fonts, hand-drawn

`style { look: handDrawn; theme: night; font: handwriting; roughness: 1.6; hachure: true; }`

- **Theme (palette):** classic colours, `dark`/`night`, `neutral`… palettes swap the whole colour story at once ([live look comparison](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/09-look-comparison.ddn&mode=explore)).
- **Look:** `standard` vs `handDrawn` — the sketch style with wobbly pens, tuned by `roughness` and `hachure` (pencil-style shading). Hand-drawn signals "draft, discussable" — use it on purpose, for early designs.
- **Font:** `sans`/`serif`/`mono`/`handwriting`. The **base font size has a readability floor**: if the smallest text would drop below the minimum, you get `DDN071` naming the smallest allowed value. Kind to readers; see the [FAQ](FAQ).

Everything in this section is *presentation* — it lives in formats, views, or the appearance drawer, never in the data. [The three parts](Guide-The-three-parts) means you can have the honest engineering original and the sketchy workshop version of the same model, side by side.

## The page: artboard and overflow

`publication { size: content; width: 1360px; height: 860px; margin: 30px; fit: none; overflow: warn; minimum_text: 8pt; }`

- `size: content` lets the page grow around the diagram — the friendly default.
- Fixed `width`/`height` gives an exact artboard for slides and print ([live publication example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/13-publication.ddn&mode=explore)).
- `overflow: warn|error` decides what happens when content can't fit at readable text sizes: a warning, or a refusal. Choose `error` for anything you publish — it converts "people squinting" into "you get told".

## Chrome: legend, title, footer

The furniture around the diagram is controlled independently of the legend's *content*: `legend: auto|on|off`, `title: on|off`, `footer: on|off` (or a `chrome { … }` group). Defaults: the relationship key shows whenever it has something to say, title and footer always show; `off` suppresses and reclaims the space. One interaction worth knowing: `legend: off` with a *numbered* legend (`mode: numbers`) is an error (`DDN047`) — numbers in the drawing need the key that explains them.

## One file, four views — see every knob

Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply, then flip between the three views:

```
ddn "0.5";
module "wiki.layout.demo";

data flow {
    object intake "Intake" { kind: activity; }
    object review "Review" { kind: activity; }
    object approve "Approve" { kind: activity; }
    object archive "Archive" { kind: table; fields { field doc_id { key: primary; } } }
    relation r1 "submit" @intake -> @review { kind: flow; }
    relation r2 "pass on" @review -> @approve { kind: flow; }
    relation r3 "file" @approve -> @archive { kind: flow; }
}

view auto "Automatic layout" {
    data: [@flow];
    spacing: loose;
    projection { kind: graph; profile: "ddn@1"; }
    publication { size: content; fit: none; overflow: error; }
}

view guided "Guided layout" {
    data: [@flow];
    layout { algorithm: layered; direction: right; gap: 70px; }
    projection { kind: graph; profile: "ddn@1"; }
    place @flow.intake { at: [0px, 0px]; }
    route @flow.r3 { source_side: south; }
    publication { size: content; fit: none; overflow: error; }
}

view styled "Hand-drawn dark" {
    data: [@flow];
    style { look: handDrawn; theme: night; font: handwriting; roughness: 1.6; hachure: true; }
    legend: on;
    title: on;
    footer: off;
    projection { kind: graph; profile: "ddn@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the look comparison live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/09-look-comparison.ddn&mode=explore) · [Try spacing hints live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/60-spacing-hints.ddn&mode=explore)

**Gentle next steps:**

1. **Unpin.** Remove the `place` line from the guided view — did the picture get worse? Most pins fail this test.
2. **Steer a crossing.** Make `r3` cross the flow, then fix it with `route` side hints instead of a pin.
3. **Dress rehearsal.** Copy the styled view and flip `night` to `forest` (or just change `roughness`) — costume changes are free; that's the point of keeping looks out of the data.

**Common mistakes:**

- **Pinning everything.** A fully pinned diagram is a dead diagram — every edit is manual labour. Pin the few that matter.
- **Fighting the engine.** If you and the layout engine are arm-wrestling, the answer is usually a bigger `gap`, a different `algorithm`, or *less content on the view* — not more pins.
- **Hand-drawn by default.** The sketch look says "draft". Don't put it on the compliance document.
- **Ignoring `overflow: error`.** A diagram that silently shrank its text below readable is a diagram nobody reads. Let the page tell you.

## Where next

- [The three parts](Guide-The-three-parts) · [Reuse](Guide-Reuse) (formats and bundles) · [Using the tool](Guide-Using-the-tool) (the appearance drawer, the live version of all this)

---

Applies to DDN 0.7.x.

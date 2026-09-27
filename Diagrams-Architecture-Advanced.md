# Architecture — deployment views and isometric buildings

The [first architecture page](Diagrams-Architecture) covered C4's logical zoom levels. This page covers the two *physical* questions: **where does it run** (deployment/placement views) and a crowd-pleasing way to present it (isometric diagrams whose building heights come from data).

## 1. What they are

A **deployment/placement view** draws the same logical pieces grouped by *where they live*: this box of the picture is on-premises, that box is the cloud. In DDN you draw these boundaries as **frames** — labelled regions that gather members — around a plain graph view.

![Isometric architecture: graph nodes drawn as extruded buildings on a ground plane](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/isograph/iso_map.svg)

An **isometric view** tilts the whole picture: every node stands up as a little 3D prism on a ground plane, and each prism's height can come from your data — so the drawing is part map, part bar chart.

## 2. What they're for

The placement view answers the question incidents and lawyers ask: **"which copy lives where, and what crosses the boundary?"** When the primary shard is in the basement and the follower is in the cloud, the *line between the frames* is where latency, cost, and compliance live. Drawing it beats discovering it.

The isometric view is for **presenting and dashboards**. Height-from-data turns an architecture map into a glanceable health picture: the taller the building, the busier the tier. It's the rare case where 3D earns its keep — the depth *means* something.

## 3. Why these and not others

- **Placement frame vs separate diagrams:** two frames on one view beats two diagrams that drift apart. One model, one picture of the boundary.
- **Iso vs plain graph:** pick iso when height carries a number and the audience is watching, not studying. For dense technical review, flat wins — flat packs more detail per pixel.
- **Iso vs a bar chart:** an [iso chart](Diagrams-Isometric) compares values; an iso *architecture* view keeps the connections visible. If the connections don't matter, you want the chart.
- **Placement vs C4 container view:** C4 says what the parts *are*; placement says where they *run*. They complement, they don't compete.

## 4. Example use cases

- **Hybrid database:** primary on-premises, follower and read replicas in the cloud ([live placement example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/use-cases/10-hybrid-deployment.ddn&mode=explore) — two frames, numbered legend).
- **Tiers as a skyline:** client → CDN → gateway → service → store, heights by tier ([live iso architecture](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/73-iso-architecture.ddn&mode=explore)).
- **Load-driven heights:** a host page refreshes the data and the buildings grow and shrink on each tick ([live iso load monitor](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/iso-load-monitor.html)).

## 5. Meet the symbols

**The frame.** A labelled dashed region: `frame local "ON-PREMISES" { members: [...] }`. Frames are a *view* feature — the data doesn't change, only the grouping on this drawing. That's [the three parts](Guide-The-three-parts) again: placement is presentation.

**The boundary line.** Where a relation crosses a frame edge, your readers should pause: that's a network hop, a trust boundary, or a bill. Number the crossings in the legend (the live example does exactly that) and the diagram becomes a checklist.

**The prism (iso node).** With `iso: true` on a graph view, every node extrudes. The view sets a default `depth` (height); any object can override with its own `depth:` — that's how the ledger store towers over the client app. Set `depth` to a data path (like the iso charts' `"x_record.load"`) and heights follow your numbers.

**The ground plane.** Relations are routed flat first, then projected onto the plane — the lines are honest 2D routes wearing 3D glasses, never fake 3D geometry. Which is also why iso stays readable: the layout engine you already know did the hard part.

**The graceful fallback.** Isometric depth is an optional module (`ddn-iso` — one small extra script for embeds; the tool and CLI already include it). Without it, the view doesn't crash or silently flatten: it draws a visible placeholder with a coded `DDN-E010` diagnostic. You always know which world you're in.

## 6. Make it yourself

The same tiny platform twice — flat, then isometric with per-building heights. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply, then flip between views:

```
ddn "0.5";
module "wiki.iso.platform";

// The same little platform twice: flat, then isometric.
data platform {
    object client "Client app" { kind: activity; depth: 14px; }
    object gateway "API gateway" { kind: topic; depth: 30px; }
    object orders "Orders service" { kind: activity; depth: 44px; }
    object ledger "Ledger store" { kind: table; depth: 58px; }
    relation r1 "HTTPS" @client -> @gateway { kind: flow; }
    relation r2 "routes" @gateway -> @orders { kind: flow; }
    relation r3 "persists" @orders -> @ledger { kind: flow; }
}

view flat "Platform / flat" {
    data: [@platform];
    projection { kind: graph; profile: "ddn@1"; }
    publication { size: content; fit: none; overflow: warn; }
}

view buildings "Platform / isometric" {
    data: [@platform];
    projection { kind: graph; profile: "ddn@1"; iso: true; depth: 18px; }
    publication { size: content; fit: none; overflow: warn; }
}
```

[Try the iso architecture example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/73-iso-architecture.ddn&mode=explore) · [Try the placement frames example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/use-cases/10-hybrid-deployment.ddn&mode=explore)

**Gentle next steps:**

1. **Re-skyline it.** Change one `depth:` value and Apply — the skyline reshapes. Give the gateway the tallest tower and ask a teammate if the picture now tells a *true* story about your system.
2. **Add a frame.** Wrap `gateway`, `orders` and `ledger` in a `frame dc "DATACENTRE" { members: [...] }` on the flat view — watch the HTTPS relation become the boundary-crosser.
3. **Bind height to data.** Look at the [iso charts example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/72-iso-charts.ddn&mode=explore) to see `depth: "x_record.load"` — then imagine a host page feeding it live numbers.

**Common mistakes:**

- **3D for its own sake.** If no number drives the heights, iso is decoration. It still looks great in a pitch deck — just don't ship it as an operations view.
- **Frames everywhere.** Frames are for *meaningful* boundaries (machine, region, trust zone). Grouping "stuff I felt like grouping" adds ink and hides the crossings that matter.
- **Unlabelled crossings.** A relation that crosses a placement boundary without a word about how (TLS? a VPN? a queue?) is the diagram dodging its most important job.
- **Assuming iso means 3D routing.** Routes are computed flat, then projected. If a route looks odd in iso, check the flat view first — that's where layout decisions live.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [deployment & infrastructure kinds](Ref-Kinds-Deployment) · [distribution & replication kinds](Ref-Kinds-Distribution) · [structural relations (cardinality marks)](Ref-Relations-Structural) · [dependency relations](Ref-Relations-Dependency) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- **[UML — all fourteen families](Diagrams-UML)** · [What DDN doesn't do with UML yet](UML-not-supported)

- [Architecture — C4](Diagrams-Architecture) · [Isometric charts](Diagrams-Isometric) · [Networks](Diagrams-Networks) · [Dashboards](Diagrams-Dashboards)

---

Applies to DDN 0.7.x.

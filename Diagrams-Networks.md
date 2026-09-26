# Networks — force, arc and edge-bundled graphs

## 1. What it is

A network diagram draws **connections**: things as nodes, relationships as links, no hierarchy required. When the numbers on the links matter (how many calls, how many passes), DDN's network charts draw the same connections three different ways — **force-directed** (physics-style clusters), **arc** (nodes on a line, links as arcs above), and **edge-bundled** (similar routes braided together).

![A force-directed network: services clustered by call volume](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-force-1.svg)

## 2. What it's for

Networks answer "**what's connected to what, and how tightly?**" — the question trees and tables dodge. Who's the hub? What clusters naturally? Where's the single link holding two groups together? Draw a service mesh as a force graph and the architecture's *actual* shape appears — often embarrassingly different from the diagram in the design doc.

## 3. Why this one and not another one — and which layout

- **Network vs tree:** strict one-parent hierarchy? That's a [tree](Diagrams-Trees). The moment links cross between branches, you're in network country.
- **Network vs matrix:** a [matrix](Diagrams-Matrices) compares *listed* pairs precisely; a network reveals *structure* you didn't know to list. Hub-spotting → network; exhaustive checking → matrix.
- **Force vs arc vs bundling:**
  - **Force-directed** — the explorer. Nodes repel, links pull, and clusters settle out on their own. Best first look at an unknown network.
  - **Arc diagram** — the comparer. Nodes on one axis, links as arcs; long-distance connections and well-connected nodes stand out, and you can order the axis deliberately (alphabetical, by group).
  - **Edge bundling** — the declutterer. Similar routes braid into "cables", so a dense web reads as a few highways with local exits. Best for big, hairy, route-like networks (it works off dotted hierarchy paths, like the tree charts).
- **Physical networks:** for office LANs and rack elevations there are dedicated profiles ([live LAN + rack example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/54-network-diagram.ddn&mode=explore)) — same idea, plumbing flavour.

## 4. Example use cases

- **Service-mesh traffic:** weighted calls between services as force, arc and bundled views ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/65-network-charts.ddn&mode=explore) — flip all three).
- **Deployment routes** braided by region ([live edge bundling](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/65-network-charts.ddn&mode=explore) — the "Deployment routes" view).
- **A passing network:** who passes to whom on a line — the example below.
- **An office LAN and its rack** ([live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/54-network-diagram.ddn&mode=explore)).

## 5. Meet the symbols

**The node.** One per name in your data. In the chart-family networks you don't even declare nodes — records with `from` and `to` fields *imply* them, and every layout materializes the same cast.

**The weighted link.** Each record carries a number (`n: 320, unit: "req/min"`) — thickness or emphasis follows the weight, so the busy links announce themselves. Unit honesty applies here as everywhere: mixed units are rejected.

**The cluster (force layout).** Densely interlinked nodes drift together; strangers drift apart. Clusters are *discovered*, not declared — when the force graph clusters differently than your org chart, believe the force graph and go ask why.

**The arc.** Nodes on a straight axis, links as semicircles. Long arcs = long-distance relationships; a node bristling with arcs = a hub. The axis order is a design choice with real consequences — group-related nodes adjacent and the arcs bunch into readable bands.

**The bundle.** Links that share hierarchy-prefixes (eu.backend.*, us.backend.*) braid together. You trade the ability to trace individual strands for the ability to see the *highways* — the right trade exactly when individual strands stopped being readable.

## 6. Make it yourself

A passing network, drawn two ways. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply, then flip between views:

```
ddn "0.5";
module "wiki.networks.passing";

// Who passes to whom: weighted connections drawn three ways.
data passes {
    object p1 "A → B" { kind: record; x_record: { from: "A. Chen", to: "B. Okafor", n: 18, unit: "passes" }; }
    object p2 "B → C" { kind: record; x_record: { from: "B. Okafor", to: "C. Novak", n: 12, unit: "passes" }; }
    object p3 "A → C" { kind: record; x_record: { from: "A. Chen", to: "C. Novak", n: 7, unit: "passes" }; }
    object p4 "C → D" { kind: record; x_record: { from: "C. Novak", to: "D. Sato", n: 15, unit: "passes" }; }
    object p5 "B → D" { kind: record; x_record: { from: "B. Okafor", to: "D. Sato", n: 9, unit: "passes" }; }
    object p6 "D → A" { kind: record; x_record: { from: "D. Sato", to: "A. Chen", n: 5, unit: "passes" }; }
}

view passing_force "Passing / force-directed" {
    data: [@passes];
    projection { kind: chart; profile: "chart.force@1"; records: [@passes.p1, @passes.p2, @passes.p3, @passes.p4, @passes.p5, @passes.p6]; mark: force; x: "x_record.from"; target: "x_record.to"; y: "x_record.n"; unit: "passes"; width: 900px; height: 620px; }
    publication { size: content; fit: none; }
}

view passing_arc "Passing / arc diagram" {
    data: [@passes];
    projection { kind: chart; profile: "chart.arc@1"; records: [@passes.p1, @passes.p2, @passes.p3, @passes.p4, @passes.p5, @passes.p6]; mark: arc; x: "x_record.from"; target: "x_record.to"; y: "x_record.n"; unit: "passes"; width: 900px; height: 620px; }
    publication { size: content; fit: none; }
}
```

[Try the service-mesh networks live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/65-network-charts.ddn&mode=explore) (force, arc, and edge bundling — plus a bundled view that needs the hierarchical paths)

**Gentle next steps:**

1. **Add a playmaker.** Add two records where E. Fitzgerald feeds everyone — watch the force view instantly re-cluster around the new hub.
2. **Same data, third layout.** Open the [live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/65-network-charts.ddn&mode=explore) and compare your two views with the bundled one. Which layout would you put on the coach's tablet?
3. **Find the weak link.** Which single relation, removed, splits your passing network in two? Remove it and Apply — networks make structural risk *visible*.

**Common mistakes:**

- **Hairballs.** A force graph of 500 nodes is a screenshot of noise. Filter, bundle, or split — readability decides the layout, not completeness.
- **Reading force distances as measurements.** In a force layout, distance means "less connected", not a number. Only weights and cluster membership carry facts.
- **Arc diagrams with random axis order.** The axis *is* the design. Order nodes by group or degree, or the arcs braid into spaghetti.
- **Bundling when individuals matter.** Bundles hide strands. If the question is "which exact service calls the database?", unbundle.
- **Networks when a table would do.** Six nodes, eight links? A [matrix](Diagrams-Matrices) answers faster. Networks earn their keep at scale.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [deployment & infrastructure kinds](Ref-Kinds-Deployment) · [structural relations (cardinality marks)](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Trees](Diagrams-Trees) · [Packed trees](Diagrams-Trees-Packed) · [Matrices](Diagrams-Matrices) · [Architecture (C4)](Diagrams-Architecture)

---

Applies to DDN 0.7.x.

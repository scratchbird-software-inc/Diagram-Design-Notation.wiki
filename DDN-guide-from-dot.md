[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from Graphviz? Welcome.

Graphviz DOT is a simple, much-loved way to write a graph as text. DDN reads it too, and turns it into a diagram that DDN lays out and checks.

## Convert a graph

The converters are a tool of their own: use the [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)  page (choose **Graphviz DOT**), or the command line: `node ddn-convert.mjs dot graph.gv > graph.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error). The report lists everything that was approximated or left out, with its line.

## What a graph becomes

- **A plain graph or digraph** becomes a general DDN diagram (`ddn@1`): every node is a box with its label, every edge a connection with its label. A directed edge becomes a dependency arrow (source depends on target) and an undirected edge a plain *associated* line, because a DOT edge carries no meaning beyond its direction.

- **A digraph that uses flowchart shapes** (`diamond`, `cylinder`, `parallelogram`) becomes a documented flowchart (`flow.documented@2`), written by the same code as the Mermaid flowchart converter.

- **Clusters** (`subgraph cluster_…`) become groups. `rankdir` becomes the layout direction.

- **Names, labels and subgraph ends** are read the way DOT reads them: quoted names, `"a" + "b"`, `\n` line breaks, `\N`, HTML-like labels as plain text, and `a -> {b c}`.

- **Styling and layout are reported, not copied:** colours, fonts, `rank=same`, ports, edge styles. DDN lays the diagram out itself, the same way every time.

Only the first graph in a file is converted; a second one is reported.

## A dependency graph

DOT

```
digraph build {
    rankdir=LR;
    app -> lib [label="links"];
    app -> util;
    lib -> util;
    subgraph cluster_tests { label="Tests"; unit; }
    unit -> lib;
}
```

DDN

```
view "build" as ddn@1
    with
        layout
            direction "right"
        regions
            item
                id "cluster_tests group"
                name "Tests"
                members
                    item
                        id "unit"
    element "app" as object
    element "lib" as object
    element "util" as object
    element "unit" as object
        with
            id "unit"
    connect "app" to "lib" as depends : "links"
    connect "app" to "util" as depends
    connect "lib" to "util" as depends
    connect "unit" to "lib" as depends
```

## An undirected graph

DOT

```
graph friends {
    Alice -- Bob -- Carol;
    Alice -- Carol [label="sisters"];
}
```

DDN

```
view "friends" as ddn@1
    element "Alice" as object
    element "Bob" as object
    element "Carol" as object
    connect "Alice" to "Bob" as assoc
    connect "Bob" to "Carol" as assoc
    connect "Alice" to "Carol" as assoc : "sisters"
```

## A flowchart

DOT

```
digraph checkout {
    start [shape=oval, label="Start"];
    stock [shape=diamond, label="In stock?"];
    ship [label="Ship it"];
    done [shape=oval, label="Done"];
    start -> stock;
    stock -> ship [label="yes"];
    stock -> done [label="no"];
    ship -> done;
}
```

DDN

```
view "checkout" as flow.documented@2
    element "start" as flow.start : "Start"
    element "stock" as flow.decision : "In stock?"
    element "ship" as flow.process : "Ship it"
    element "done" as flow.end : "Done"
    connect "start" to "stock" as flow.next
    connect "stock" to "ship" as flow.next : "yes"
    connect "stock" to "done" as flow.next : "no"
    connect "ship" to "done" as flow.next
```

## Other formats DDN can read

- [Mermaid](DDN-guide-from-mermaid)

- [PlantUML](DDN-guide-from-plantuml)

- [Structurizr DSL](DDN-guide-from-structurizr)

- [BPMN 2.0 XML](DDN-guide-from-bpmn)

- [GraphML](DDN-guide-from-graphml)

- [draw.io](DDN-guide-from-drawio)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-dot.html). Current contract: `ddn-next-1`, utility API 1.0.

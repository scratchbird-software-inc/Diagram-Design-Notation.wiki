[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from Mermaid? Welcome.

Mermaid showed how pleasant it is to write a diagram as a few lines of text, and it inspired DDN. DDN goes further for system, data and business analysis. You can bring your Mermaid diagrams with you.

## Convert a diagram

The converters are a tool of their own, separate from the viewer and designer:

- **The converter page:** open [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html) , paste your Mermaid text or open a `.mmd` file, and press Convert. You get DDN text and a short report of anything that was approximated or left out.

- **The command line:** `node ddn-convert.mjs mermaid diagram.mmd > diagram.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error).

- **In the designer:** choose **File › Import from Mermaid…**. This uses the same converters when they sit beside the designer page.

These Mermaid diagrams convert today. Developers can call `DDN.fromMermaid(text)`.

| Mermaid | Becomes this DDN diagram type |
| --- | --- |
| flowchart, graph | `flow.documented@2` |
| sequenceDiagram | `uml.sequence@2` |
| classDiagram | `uml.structure@2` |
| stateDiagram, stateDiagram-v2 | `state.flat@1 or state.composite@1` |
| erDiagram | `erd.crowfoot@1` |
| mindmap | `mindmap.basic@1` |
| timeline | `timeline.basic@1, or panels.basic@1 for free-text periods` |
| journey | `panels.journey@1` |
| gantt | `timeline.basic@1` |
| gitGraph | `git.history@1` |
| pie, xychart-beta | `chart.basic@1` |
| sankey-beta | `chart.sankey@1` |
| quadrantChart | `quadrant.chart@1` |
| radar-beta | `chart.radar@1` |
| treemap-beta | `chart.treemap@1` |
| block-beta | `block.grid@1` |
| packet-beta | `packet.layout@1` |
| requirementDiagram | `sysml.requirements@1` |
| C4Context, C4Container, C4Component, C4Dynamic, C4Deployment | `c4.context@1, c4.container@1, c4.component@1, c4.dynamic@1, c4.deployment@1` |

Coming from Graphviz instead? See [Coming from Graphviz?](DDN-guide-from-dot) . Or from PlantUML? See [Coming from PlantUML?](DDN-guide-from-plantuml) . Or from Structurizr? See [Coming from Structurizr?](DDN-guide-from-structurizr) . Or from a BPMN tool? See [Coming from BPMN tools?](DDN-guide-from-bpmn) . Or from GraphML (yEd, Gephi, NetworkX)? See [Coming from GraphML?](DDN-guide-from-graphml) .

A few Mermaid diagram types have no DDN counterpart yet (`architecture-beta`, `kanban` and `zenuml`, for example). They are reported as not supported, never guessed.

## What carries over, and what changes

- **Meaning carries over:** every box, line, label, message, member and cardinality.

- **Positions do not:** DDN lays the diagram out itself, the same way every time.

- **Styling is reported:** Mermaid colours, classes and click links are listed in the report rather than copied, because DDN styles by diagram type and by your own settings.

- **DDN may ask for more:** a finished DDN flowchart, for example, needs every step to lead to an end. The report points out where a Mermaid diagram falls short.

## A flowchart

Mermaid

```
flowchart LR
    A([Start]) --> B[Take order]
    B --> C{In stock?}
    C -->|yes| D[Ship it]
    C -->|no| E[Order more]
    E --> D
    D --> F([Done])
```

DDN

```
view "Flowchart" as flow.documented@2
    with
        layout
            direction "right"
    element "A" as flow.start : "Start"
    element "B" as flow.process : "Take order"
    element "C" as flow.decision : "In stock?"
    element "D" as flow.process : "Ship it"
    element "E" as flow.process : "Order more"
    element "F" as flow.end : "Done"
    connect "A" to "B" as flow.next
    connect "B" to "C" as flow.next
    connect "C" to "D" as flow.next : "yes"
    connect "C" to "E" as flow.next : "no"
    connect "E" to "D" as flow.next
    connect "D" to "F" as flow.next
```

## A sequence diagram

Mermaid

```
sequenceDiagram
    actor C as Customer
    participant S as Shop
    C->>S: Place order
    S-->>C: Receipt
```

DDN

```
view "Sequence" as uml.sequence@2
    element "C" as uml.actor : "Customer"
    element "S" as object : "Shop"
    connect "C" to "S" as uml.message named "message 1" : "Place order"
        with
            id "message 1"
            metadata
                x_message
                    sort "synch"
    connect "S" to "C" as uml.message named "message 2" : "Receipt"
        with
            id "message 2"
            metadata
                x_message
                    sort "reply"
```

## An ER diagram

Mermaid

```
erDiagram
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER {
        string name PK
        string email
    }
```

DDN

```
view "Entities" as erd.crowfoot@1
    element "CUSTOMER" as entity
        data
            field.type.key
            "name"."string".primary
            "email"."string"
    element "ORDER" as entity
    connect "CUSTOMER" to "ORDER" as ref : "places"
        with
            properties
                source_mark "one"
                target_mark "zeromany"
```

## A pie chart

Mermaid

```
pie title Pets at home
    "Dogs" : 386
    "Cats" : 85
    "Rats" : 15
```

DDN

```
version ddn-next-1

element "data::1" as record
    with
        id "data::1"
        title "Dogs"
        metadata
            x_record
                category "Dogs"
                value 386

element "data::2" as record
    with
        id "data::2"
        title "Cats"
        metadata
            x_record
                category "Cats"
                value 85

element "data::3" as record
    with
        id "data::3"
        title "Rats"
        metadata
            x_record
                category "Rats"
                value 15

view "Pets at home" as chart.basic@1
    with
        title "Pets at home"
        projection
            options
                records
                    item
                        id "data::1"
                    item
                        id "data::2"
                    item
                        id "data::3"
                mark "pie"
                x "metadata.x_record.category"
                y "metadata.x_record.value"
```

## A Gantt chart

Mermaid

```
gantt
    title Launch plan
    dateFormat YYYY-MM-DD
    section Build
    Design   :done, d1, 2026-01-05, 7d
    Develop  :active, d2, after d1, 14d
    section Ship
    Release  :milestone, m1, after d2, 0d
```

DDN

```
view "Launch plan" as timeline.basic@1
    with
        projection
            options
                records
                    item
                        id "Design"
                    item
                        id "Develop"
                    item
                        id "Release"
                start "metadata.x_record.start"
                end "metadata.x_record.end"
                label "title"
                dependencies
                    item
                        id "Design before Develop"
                    item
                        id "Develop before Release"
    element "Design" as activity
        with
            id "Design"
            metadata
                x_record
                    start "2026-01-05"
                    end "2026-01-12"
                    status "done"
                    task_id "d1"
                    duration "7d"
                    section "Build"
    element "Develop" as activity
        with
            id "Develop"
            metadata
                x_record
                    start "2026-01-12"
                    end "2026-01-26"
                    status "active"
                    task_id "d2"
                    duration "14d"
                    section "Build"
    element "Release" as activity
        with
            id "Release"
            metadata
                x_record
                    start "2026-01-26"
                    end "2026-01-26"
                    milestone true
                    task_id "m1"
                    duration "0d"
                    section "Ship"
    connect "Design" to "Develop" as analysis.precedes
        with
            id "Design before Develop"
    connect "Develop" to "Release" as analysis.precedes
        with
            id "Develop before Release"
```

## A git graph

Mermaid

```
gitGraph
    commit id: "Start"
    branch feature
    commit id: "Add login"
    checkout main
    merge feature
    commit id: "Release" tag: "v1.0"
```

DDN

```
view "Git history" as git.history@1
    element "Start" as object
    element "Add login" as object
        with
            metadata
                x_git
                    branch "feature"
    element "Merge feature into main" as object
    element "Release" as object
        with
            metadata
                x_git
                    tag "v1.0"
    connect "Start" to "Add login" as assoc
    connect "Add login" to "Merge feature into main" as assoc
```

## Icons and fonts

Mermaid points to free icon and font sites. They work with DDN too: see [Free icons and fonts](DDN-guide-free-fonts-and-icons) .

## Other formats DDN can read

- [Graphviz DOT](DDN-guide-from-dot)

- [PlantUML](DDN-guide-from-plantuml)

- [Structurizr DSL](DDN-guide-from-structurizr)

- [BPMN 2.0 XML](DDN-guide-from-bpmn)

- [GraphML](DDN-guide-from-graphml)

- [draw.io](DDN-guide-from-drawio)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-mermaid.html). Current contract: `ddn-next-1`, utility API 1.0.

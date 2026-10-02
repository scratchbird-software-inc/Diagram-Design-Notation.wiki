# Reference — every element kind and relation

> Also on the website: the [reference section](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/) carries the same catalogue with site chrome.

This is the complete shelf catalogue of DDN. Every **element kind** (the boxes and symbols you can place — 375 of them) and every **relation** (the lines between them — 185 of them) gets its symbol, a plain-language meaning, the extra information it accepts, and a small example you can paste into the [tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html) as-is.

Why so many kinds? Because a diagram that says *exactly* what a thing is — a queue, not a box labelled "queue-ish" — never needs a footnote. You don't need to know them all. Skim the family that matches your job, steal an example, and come back when you meet something new.

## Element kinds by family

| Page | Kinds |
| --- | --- |
| [Concept & model kinds](Ref-Kinds-Concept) | 69 |
| [Relational (SQL) kinds](Ref-Kinds-Sql) | 20 |
| [Data structure kinds](Ref-Kinds-Data) | 41 |
| [Analytics & reporting kinds](Ref-Kinds-Analytics) | 12 |
| [Interface & messaging kinds](Ref-Kinds-Interface) | 39 |
| [Activity & process kinds](Ref-Kinds-Activity) | 90 |
| [Namespace & catalog kinds](Ref-Kinds-Namespace) | 8 |
| [Deployment & infrastructure kinds](Ref-Kinds-Deployment) | 20 |
| [Distribution & replication kinds](Ref-Kinds-Distribution) | 10 |
| [Time & lifecycle kinds](Ref-Kinds-Temporal) | 8 |
| [Governance & responsibility kinds](Ref-Kinds-Governance) | 47 |
| [Evidence & documentation kinds](Ref-Kinds-Evidence) | 11 |

## Relations by family

| Page | Relations |
| --- | --- |
| [Structural relations](Ref-Relations-Structural) | 35 |
| [Flow (data movement) relations](Ref-Relations-Flow) | 34 |
| [Dependency & reference relations](Ref-Relations-Dependency) | 39 |
| [Mapping & representation relations](Ref-Relations-Mapping) | 20 |
| [Control & orchestration relations](Ref-Relations-Control) | 24 |
| [Lineage & derivation relations](Ref-Relations-Lineage) | 11 |
| [Governance & responsibility relations](Ref-Relations-Governance) | 14 |
| [Annotation relations](Ref-Relations-Annotation) | 8 |

## How to read a kind page

Each kind entry shows four things: **what it looks like** (the drawn symbol), **what it represents** (the idea, not the picture), **where it shows up** (the diagram types that use it), and **what you can add** (optional properties — labels, datatypes, keys, notes and so on). The examples are minimal on purpose: they pin nothing down, so DDN picks the layout and you see the kind's own defaults.

Style never changes meaning. A `table` drawn hand-drawn, neo, or plain is still a table — looks come from [styles](Guide-Layout-and-appearance), meaning comes from the kind.

## Looking the other way

If you know the *diagram* you want and need its symbols, start from the diagram-type pages instead — each one ends with an "Elements & relations used" block that links back here: [ER diagrams](Diagrams-ERD), [flowcharts](Diagrams-Flowcharts), [architecture](Diagrams-Architecture), and the rest of the [diagram type list](Ref-Diagram-types).

---

*Applies to DDN 0.7.0. Every example in this reference passes the tool's own check and render steps.*

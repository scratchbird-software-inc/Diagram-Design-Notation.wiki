# UML diagrams — all fourteen families

UML (the Unified Modeling Language) is the best-known family of software diagrams. Its current standard, UML 2.5.1, defines fourteen diagram types — and DDN ships a named, tested profile for **every one of them**. You write one model in plain text; the class view, the sequence view and the deployment view all project from it, so the pictures can never disagree with each other.

![A UML class diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-structure-2.svg)

Each family below links its rendered profile plate, a full worked example, and the deep-dive wiki page. Every example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) — pick "design" mode and paste the source, or browse the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/) with designer links per figure.

**What is deliberately not covered** (file formats, execution engines, certification) lives on its own honest page: [What DDN doesn't do with UML yet](UML-not-supported).

## Structural diagrams

### Class diagrams — the backbone

Types, their attributes and operations, and the relationships between them. DDN draws: attribute/operation compartments with `+ − # ~` visibility, static underlines and abstract italics; association ends with role names, multiplicity (`1`, `0..*`, …) and qualifiers; aggregation (hollow diamond) and composition (filled diamond); navigability arrowheads; association classes (a class box dashed to the association's midpoint); n-ary associations (the diamond junction with three or more ends); generalization sets (`{disjoint, complete}` labels); templates (the dashed parameter box); enumerations; derived members (`/name`); property strings (`{ordered}`, `{unique}`, `{readOnly}`); and provided/required interfaces (lollipop and socket).

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-structure-2.svg) · [Worked example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-75-uml-class-complete.svg) · reference: [concept kinds](Ref-Kinds-Concept) · [structural relations](Ref-Relations-Structural)

### Object diagrams — a snapshot of instances

Instances at one moment in time, with underlined `name : Classifier` titles, slot values (checked against the classifier's declared datatypes), and links with multiplicity labels.

[Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

### Package diagrams — how models are organized

Package boxes that nest, `«import»` / `«access»` / `«merge»` dependencies between them, and `+`/`−` visibility marks on the packaged elements.

[Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

### Deployment diagrams — what runs where

Nodes, devices and execution environments drawn as 3D boxes (with «device» / «execution environment» headers), artifacts as dog-eared documents, `«deploy»` and `«manifest»` dashed dependencies, communication paths with multiplicity, and nodes nested inside nodes. See [deployment & advanced architecture](Diagrams-Architecture-Advanced).

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-deployment-1.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-78-uml-deployment.svg)

### Component diagrams — the big moving parts

Components with ports on their boundaries, assembly connectors (the ball-and-socket join), delegation connectors from a boundary port inward, and provided/required interfaces (lollipop and socket). See [architecture diagrams](Diagrams-Architecture).

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-composite-1.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-79-uml-composite.svg)

### Composite structure diagrams — inside a classifier

Parts inside a classifier (`role: Type [multiplicity]` rows), ports on class boundaries, plain connectors with role names and multiplicity, and collaboration occurrences (the dashed «collaboration» ellipse listing role bindings).

[Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-79-uml-composite.svg)

### Profile diagrams — extending UML itself

Metaclasses and stereotypes with class-style compartments («metaclass» / «stereotype» headers), the filled-triangle extension arrow, and «apply» profile application between packages.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-profile-1.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

## Behaviour diagrams

### Use case diagrams — what the system is for

Actors, use-case ellipses with extension-point compartments, subject boundaries, participation, include/extend and generalization, and extend conditions written right on the edge label.

[Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

### Activity diagrams — workflows with teeth

Actions, decisions *and* merges (separate diamonds), fork/join bars, object nodes and swimlanes — plus the full UML set: pins with parameter sets and streaming, send/accept signal pentagons, the time-event hourglass, flow final (⊗) vs activity final, interruptible regions (dashed, with lightning-bolt interrupt edges), exception handlers, structured/expansion regions («structured» / «iterative» / «parallel»), and connector circles. See [flowcharts](Diagrams-Flowcharts).

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-activity-2.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-80-uml-activity.svg)

### State machine diagrams — lifecycles

States with entry/exit/do activities and internal transitions, shallow (H) and deep (H*) history, junction/choice/entry-point/exit-point/fork/join/terminate pseudostates, full `trigger [guard] / effect` transition labels, submachine states, `after(…)`/`at(…)`/`when(…)` time events, composite states and parallel regions. See [state machines](Diagrams-States).

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-statemachine-1.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-77-uml-statemachine-complete.svg)

## Interaction diagrams

### Sequence diagrams — conversations over time

Lifelines and numbered messages in declaration order, with the complete UML 2.5.1 set: combined fragments (alt, opt, loop, break, par, neg, critical, seq, strict, ignore, consider, assert — nested, with operand guards), gates on fragment frames, «create» and ✕ destruction, synchronous (filled) vs asynchronous (open) arrowheads, explicit replies, lost/found messages, authorable execution bars, `{time}`/`{duration}` constraints, and state invariants on lifelines. See [sequence & timing diagrams](Diagrams-Sequence).

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-sequence-2.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-76-uml-sequence-complete.svg)

### Communication diagrams — conversations as a graph

The same messages laid out as a graph with dotted-decimal sequence numbers, plus combined fragments drawn around message groups and `{…}` timing constraints beside labels.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-communication-2.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

### Timing diagrams — states against a clock

One band per lifeline showing which state it occupies over time, with duration/slew annotations, `{…}` time and duration constraints, state compaction, and messages between lifelines at declared time points.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-timing-2.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

### Interaction overview diagrams — the map of conversations

A flowchart whose nodes are whole interactions: referenced interactions expand inline inside their node, and interaction uses carry gates and arguments.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-interaction-overview-2.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg)

## Elements & relations used

Every symbol is in the reference: [concept kinds](Ref-Kinds-Concept) · [interface & messaging kinds](Ref-Kinds-Interface) · [structural relations](Ref-Relations-Structural) · [dependency relations](Ref-Relations-Dependency) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Sequence & timing](Diagrams-Sequence) · [State machines](Diagrams-States) · [Flowcharts](Diagrams-Flowcharts) · [Architecture](Diagrams-Architecture) · [Deployment & iso](Diagrams-Architecture-Advanced) · [ER diagrams](Diagrams-ERD)
- [What DDN doesn't do with UML yet](UML-not-supported)

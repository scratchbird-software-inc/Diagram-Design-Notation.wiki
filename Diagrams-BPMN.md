# BPMN diagrams — all four families

BPMN (Business Process Model and Notation) is the standard way to draw business processes. DDN ships named, tested profiles for **all four BPMN 2.0.2 diagram families**: process, collaboration, choreography and conversation.

![A BPMN process diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/bpmn-process-1.svg)

Every example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) and renders in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Process diagrams — the work itself

The full BPMN 2.0.2 process surface:

- **Events** — start, intermediate and end events as proper rings (thin, double, thick), with all fourteen triggers (message, timer, signal, error, escalation, compensation, conditional, link, terminate, cancel, multiple, parallel multiple) drawn as inner icons. Boundary events attach to their task's border — dashed when non-interrupting.
- **Gateways** — exclusive (X), parallel (+), inclusive (O), complex (star), event-based (pentagon) and exclusive event-based, with real glyphs, not text prefixes.
- **Activities** — tasks, collapsed and expanded subprocesses, call activities (thick border), transactions (double border), ad-hoc (~) and event subprocesses (dashed), with loop, parallel (|||) and sequential (≡) multi-instance and compensation markers as bottom badges.
- **Data** — data objects, data inputs/outputs (with input/output set badges), data stores, and dashed data associations.
- **Flows** — sequence flows with default (slash) and conditional (diamond) variants, dashed message flows, and group/text-annotation artifacts.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/bpmn-process-1.svg) · [Worked example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-82-bpmn-complete.svg)

## Collaboration diagrams — two pools talking

Participant pools and lanes as bands, collapsed (black-box) pools, and dashed message flow that is only allowed across pools — the rule is checked, not just drawn.

[Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-82-bpmn-complete.svg)

## Choreography diagrams — the handshake

Choreography tasks with two or more participant bands (multi-instance bands included), choreography subprocesses and gateways, and sequence flows between the bands.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/bpmn-choreography-1.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-82-bpmn-complete.svg)

## Conversation diagrams — who talks about what

Conversation, sub-conversation and call-conversation hexagon nodes, with conversation links to participant bands.

[Profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/bpmn-conversation-1.svg) · [Example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-82-bpmn-complete.svg)

## What BPMN doesn't do here

BPMN XML/DI file interchange, process execution, and formal OMG certification are out of scope — the same boundary the [UML exclusions page](UML-not-supported) explains. DDN is a notation engine: it draws exactly what you declare and validates the drawing, it does not run processes.

## Elements & relations used

Every symbol on this page is explained in the reference: [activity & process kinds](Ref-Kinds-Activity) · [data kinds](Ref-Kinds-Data) · [control relations](Ref-Relations-Control) · [dependency relations](Ref-Relations-Dependency) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [Decisions & loops](Diagrams-Flowcharts-Decisions) · [UML — all fourteen families](Diagrams-UML) · [What DDN doesn't do with UML yet](UML-not-supported)

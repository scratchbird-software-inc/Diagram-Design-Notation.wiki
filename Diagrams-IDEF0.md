# IDEF0 function models

IDEF0 (IEEE 1320.1) is the classic way to model *functions* and what flows between them. Every activity is a box, and what makes IDEF0 special is that **where** an arrow touches the box says what kind of thing it is: Inputs enter the **left**, Controls arrive at the **top**, Outputs leave on the **right**, and Mechanisms (the people and tools doing the work) arrive at the **bottom** — "ICOM" for short. DDN ships the notation through the `idef0.basic@1` profile.

![An IDEF0 A-0 decomposition rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/idef0-basic-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Activity box** — the work, named with a verb phrase ("Take orders"). Every box carries a node number: `A0` for the single context activity, and `A01`, `A02`, … in a decomposition (children number under their parent — the tool checks it).
- **ICOM ports** — each port declares its ICOM type *and* its side, and the two must agree: an Input that is not on the left side is an error, not a suggestion.
- **Flow arrows** — labeled arrows between ports. Arrows fork (one source feeding many) and join (many feeding one).
- **Tunneled arrows** — an arrow with an open parenthesis at one end: it tunnels out of (or into) the diagram without a drawn endpoint.
- **Call arrows** — dashed arrows used for references between activities.
- **Decomposition badge** — the `↗ ref` badge on an activity: the detail lives in its own view.

## The rules that get checked

- ICOM type ↔ side agreement on every port.
- Unique node numbers per view; decomposition children numbered under the parent (A1 → A11, A12, …).
- A decomposition reference must point at another IDEF0 view.

## What IDEF0 doesn't do here

IDEF0 interchange formats, running or simulating the model, and formal IEEE certification are out of scope — DDN draws and validates the notation.

## Elements & relations used

Every symbol is in the reference: [activity & process kinds](Ref-Kinds-Activity) · [flow relations](Ref-Relations-Flow) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [UML activity](Diagrams-UML) · [SysML](Diagrams-SysML)

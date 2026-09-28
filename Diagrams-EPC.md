# EPC — event-driven process chains

EPC (Event-driven Process Chain) is the classic way to draw *what happens, then what happens next* in a business process — events trigger functions, functions produce events, and little connectors say whether paths are AND, OR or XOR. DDN ships the full notation through the `epc.complete@1` profile.

![A full EPC rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/epc-complete-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Event** (hexagon) — something that happened: "Order received". Events and functions must **alternate** — no event-to-event or function-to-function edges; the tool enforces it.
- **Function** (rounded box) — the work: "Check stock".
- **Connector** (small circle) — the `and` / `or` / `xor` operator, declared on the node. A split (more than one way out) must be matched by a join of the **same operator** — the fan-balancing rule, checked for you.
- **Organizational unit** (box) and **role** (rounded) — who does the work. Draw them with plain assignment lines, or group them in a lane frame.
- **Information object** (document) — the data a function reads or writes ("Pick list"), with dashed info-flow lines.
- **Process link** (box) — a pointer into another process ("Billing process"), dashed into the chain.

## The rules that get checked

- Strict alternation: event → function → event (through connectors as needed).
- Every connector declares `and`, `or` or `xor`.
- Fan-balancing: every AND/OR/XOR split needs a matching join of the same operator.
- The basic profile (`epc.basic@1`) stays exactly as it was; the full profile adds the vocabulary above.

## What EPC doesn't do here

Process simulation and BPMN interchange are out of scope — EPC draws and validates the chain; it does not run it.

## Elements & relations used

Every symbol is in the reference: [activity & process kinds](Ref-Kinds-Activity) · [governance kinds](Ref-Kinds-Governance) · [data kinds](Ref-Kinds-Data) · [control relations](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [BPMN — all four families](Diagrams-BPMN) · [UML activity](Diagrams-UML)

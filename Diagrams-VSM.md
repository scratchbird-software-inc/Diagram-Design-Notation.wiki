# Value stream maps

A value stream map (VSM) draws how material and information flow through a process — and, at the bottom, how much of the timeline is value-added work versus waiting. DDN ships the machinery through the `vsm.basic@1` profile (simple generic glyphs; detailed industry icon sets are a separate task).

![A current-state value stream map rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/vsm-basic-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Process box** — the work step, with small data rows underneath (changeover, uptime) and VA/NVA values that feed the timeline.
- **The timeline ladder** — the zigzag strip along the bottom. High segments show value-added time above the line, low notches show non-value-added time below, with totals at the right end. It draws itself from the process values in left-to-right order.
- **Inventory** (triangle with an I) — stock piling up between steps.
- **Arrows** — solid for material flow and push, dashed for pull; a zigzag arrow for electronic information, a dashed arrow for manual information.
- **Supermarket** — the controlled stock box; **kaizen burst** (star) — an improvement point; **operator** (person) — the hands doing the work.

## The rules that get checked

- Timeline values live on process boxes only and must be nonnegative numbers.
- Everything else is the usual endpoint checking on the flow and info arrows.

## What VSM doesn't do here

Detailed industry icon artwork (a separate symbol-library task), cycle-time simulation, and interchange formats are out of scope — DDN draws and validates the map.

## Elements & relations used

Every symbol is in the reference: [activity & process kinds](Ref-Kinds-Activity) · [concept kinds](Ref-Kinds-Concept) · [flow relations](Ref-Relations-Flow) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [EPC chains](Diagrams-EPC) · [Timelines](Diagrams-Timelines)

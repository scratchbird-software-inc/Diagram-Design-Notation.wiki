# Ladder diagrams (IEC 61131-3 LD)

Ladder logic is the electrician's control language: two power rails, and rungs of contacts driving a coil — read left to right, top to bottom, like the rungs of a ladder. DDN ships the notation through the `ladder.basic@1` profile with a dedicated rung layout algorithm.

![A three-rung ladder diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ladder-basic-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Power rails** — the two vertical lines flanking the diagram. Power flows (conceptually) from the left rail to the right.
- **Rungs** — one `data` block per rung; rungs stack in declaration order. Every rung drives exactly one output coil.
- **Contacts** — `—| |—` normally open, `—|/|—` normally closed, with the signal name above. These are the conditions.
- **Coils** — `—( )—` at the right rail. Variants: set `—(S)—`, reset `—(R)—`, negated `—(/)—`.
- **Parallel branches** — OR logic. You don't declare branches: contacts wired between the same junctions automatically stack as parallel tracks.
- **Function blocks** — FBD blocks (timers like `TON`, gates) sit directly on a rung, pins and all.
- **Labels, jumps, returns** — program-flow markers: a tag names a rung, `»` jumps to it, `RET` returns.

## The rules that get checked

- Each rung drives exactly one coil (`DDN-PJ211`).
- Series wiring stays within one rung (`DDN-PJ212`).
- A jump must target a label visible in the diagram (`DDN-PJ213`).
- The profile requires the ladder layout algorithm (`DDN-PJ214`).

## What ladder diagrams don't do here

Running or compiling for a PLC, IEC XML interchange formats, and formal IEC certification are out of scope — DDN draws and validates the diagram.

## Elements & relations used

Every symbol is in the reference: [activity & process kinds](Ref-Kinds-Activity) · [data kinds](Ref-Kinds-Data) · [flow relations](Ref-Relations-Flow) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [FBD function blocks](Diagrams-FBD) · [Flowcharts](Diagrams-Flowcharts) · [EPC chains](Diagrams-EPC)

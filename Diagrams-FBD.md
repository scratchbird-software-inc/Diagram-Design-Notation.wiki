# Function block diagrams (IEC 61131-3 FBD)

FBD is the control-room way to wire a process: blocks for the logic (timers, gates, counters), wires carrying typed signals between their pins. DDN ships the notation through the `fbd.basic@1` profile.

![An FBD motor-control diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/fbd-basic-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Function block** — a box with its type at the top (`TON`, `AND`) and the instance name below. Its **pins** are the squares on the sides.
- **Pin types** — every pin names its signal type (`BOOL`, `INT`, `REAL`, `TIME`, `STRING`…) printed beside it. A wire must join matching types — BOOL to INT is an error, not a suggestion.
- **Negation bubble** — the small open circle on a negated BOOL pin: "NOT this input".
- **Variables** — the named inputs and outputs (`START`, `STOP`, `MOTOR`) the blocks read and drive.
- **Wires** — the connections. Feedback wires (an output looping back into an earlier input) are allowed.

## The rules that get checked

- Pin types must match at both ends of a wire.
- Negation bubbles only on BOOL pins.
- Pin typing belongs to function blocks and variables only.

## What FBD doesn't do here

Running or compiling for a PLC, IEC XML interchange formats, and formal IEC certification are out of scope — DDN draws and validates the diagram. (Ladder-logic diagrams are a separate follow-up.)

## Elements & relations used

Every symbol is in the reference: [activity & process kinds](Ref-Kinds-Activity) · [data kinds](Ref-Kinds-Data) · [flow relations](Ref-Relations-Flow) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [SysML](Diagrams-SysML) · [EPC chains](Diagrams-EPC)

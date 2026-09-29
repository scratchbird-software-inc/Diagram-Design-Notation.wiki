# SDL — system and process diagrams

SDL (ITU-T Z.100) is the telecom world's way of describing communicating systems: **blocks** talking over **channels** at the top, and **process diagrams** inside each block showing how the work flows. DDN ships both levels through the `sdl.basic@1` and `sdl.process@1` profiles. (Its charting sibling, MSC, is over at [sequence diagrams](Diagrams-Sequence).)

![An SDL process diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/sdl-process-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## The system view

- **Blocks and agents** («block» / «agent») — the parts of the system. A **gate** is a named port on a block's border where channels attach.
- **Channels** — the links between blocks. The label in brackets is the **signal list**: `[OrderReq, OrderAck]`. The list can also be written as resolved references (`x_sdl: { signals: [ @sig, @ack ] }`) — each must point at a declared signal — plus a `nodelay` flag.
- **Signals and signal sets** — the flag glyph and the «signalset» box: the vocabulary traveling the channels.
- **Timers** — an hourglass declares a timer (`sdl.timer`); `sdl.set`/`sdl.reset` nodes bind to it (`x_sdl: { timer: @t1, duration: "5s" }`). Inputs can carry a **priority** name, mark a **spontaneous** transition, a **continuous** condition, or an **active()** query against a timer — all `x_sdl` markers on the input symbol.

## The process diagram

- **Start** (filled circle) and **states** (rounded boxes).
- **Input** (a flag pointing in) and **output** (a flag pointing out) — receiving and sending signals. Each must lead somewhere: an input or output with no way onward is an error.
- **Decision** (diamond), **task** (box), **save** (tag — store something), **create** (dashed box — bring a new process or state into being).
- **Procedure reference** (box with side bars) — a call out to a named procedure.
- Exactly one start symbol per process diagram, checked.

## The rules that get checked

- Channels connect blocks, agents, or their signals — process symbols don't belong in a system view.
- Exactly one start; every input/output/task/save/create symbol needs at least one outgoing transition.

## What SDL doesn't do here

SDL interchange formats, simulating the system, and formal ITU conformance are out of scope — DDN draws and validates the notation.

## Elements & relations used

Every symbol is in the reference: [interface kinds](Ref-Kinds-Interface) · [activity & process kinds](Ref-Kinds-Activity) · [concept kinds](Ref-Kinds-Concept) · [control relations](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Sequence & MSC](Diagrams-Sequence) · [State machines](Diagrams-States) · [UML state machines](Diagrams-UML)

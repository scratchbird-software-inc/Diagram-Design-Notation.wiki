# State machines — states and lifecycles

## 1. What it is

A state machine diagram follows **one thing through the stages of its life**: an order is *draft*, then *submitted*, then *fulfilled*, then *closed*. Boxes are states (situations the thing can be in), arrows are transitions (events that move it). The whole diagram answers: "what can happen to this thing, from where, triggered by what?"

![A composite state machine: an order lifecycle with nested and parallel states](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/state-composite-1.svg)

## 2. What it's for

State machines are how you find the **missing arrow before production does**. Every system has things with lifecycles — orders, tickets, subscriptions, game penalties — and every bug story starts with a transition nobody drew: "wait, can you cancel *after* it's shipped?" Drawing the machine makes the team answer every "can it get from here to there?" explicitly. It's also the diagram that turns into code most directly: states and events *are* the implementation.

## 3. Why this one and not another one

- **States vs flowchart:** a [flowchart](Diagrams-Flowcharts) follows a *process* (the work moves); a state machine follows a *thing* (the world acts on it). "Refund the customer" is a process step; "the refund is pending" is a state.
- **States vs timeline:** a [timeline](Diagrams-Timelines) shows *when* stages are scheduled; states show *what* stages are possible.
- **States vs sequence:** [sequence diagrams](Diagrams-Sequence) show messages between participants; a state machine shows one participant's inner life. They're two sides of the same protocol — often worth drawing both.
- **Flat vs composite:** small lifecycles are flat (one level). When a state contains a whole sub-lifecycle ("fulfillment" contains payment *and* packing, running in parallel), that's `state.composite@1` — nested frames and dashed parallel regions, as in the picture above.

## 4. Example use cases

- **An order lifecycle** with a composite fulfillment state and parallel payment/packing regions ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/44-hierarchical-state.ddn&mode=explore)).
- **A corrective-action lifecycle**, plus an *event trace* that plays a scenario through the machine and checks where it lands ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) — views 12 and 13).
- **A hockey penalty**: in play → in the box → back, with two ways out (the example below).
- **A subscription**: trial → active → past-due → cancelled, with the win-back arrow everyone forgets.

## 5. Meet the symbols

**The state (rounded box).** A situation with a name: *Draft*, *In the box*. `kind: "state.state"`. Good state names are adjectives or "-ing" situations, not actions — "Awaiting payment", not "Pay".

**The initial and final markers (filled circle / ringed circle).** `state.initial` and `state.final`: where a life begins and ends. Every machine needs to say both — an order that can never *end* is a filing problem.

**The transition (arrow).** `state.transition`, labelled with the **event** that fires it: `x_transition: { event: "payment_received" }`. The event label is the contract: same state, different event, different outcome ("release" on *time_expired* vs on *goal_scored* — ask any penalty killer).

**The composite frame.** A state drawn as a frame containing substates (`frame fulfillment "FULFILLMENT" { scope: @order.fulfillment; members: [...] }`) — "being fulfilled" is itself a little machine. **Parallel regions** are dashed frames inside it (`x_region: true`): payment and packing proceed *at the same time*, each with its own start and end.

**The trace.** On flat machines, a view can declare `traces:` — a scripted event sequence the runtime *simulates* through the machine and verifies the landing state. Your lifecycle diagram stops being a picture and becomes a test.

## 6. Make it yourself

Two minutes for tripping, as a state machine. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.states.penalty";

// A penalty in hockey as a state machine: flat states, event labels.
data penalty {
    object start "Start" { kind: "state.initial"; }
    object play "In play" { kind: "state.state"; }
    object box "In the box" { kind: "state.state"; }
    object done "Done" { kind: "state.final"; }
    relation t0 "start" @start -> @play { kind: "state.transition"; }
    relation t1 "whistle" @play -> @box { kind: "state.transition"; x_transition: { event: "penalty_called" }; }
    relation t2 "release" @box -> @play { kind: "state.transition"; x_transition: { event: "time_expired" }; }
    relation t3 "release early" @box -> @play { kind: "state.transition"; x_transition: { event: "goal_scored" }; }
    relation t4 "end" @play -> @done { kind: "state.transition"; x_transition: { event: "game_over" }; }
}

view penalty_box "Two minutes for tripping / states" {
    data: [@penalty];
    projection { kind: graph; profile: "state.flat@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the composite order lifecycle live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/44-hierarchical-state.ddn&mode=explore) · [Try the lifecycle with an event trace](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore)

**Gentle next steps:**

1. **Add the misconduct.** A second box state ("Game misconduct") reachable from `play` on a different event — and *not* returning to play. States that don't come back are exactly why you draw this.
2. **Miswire it on purpose.** Point `t3`'s event at `@play -> @box` too, and ask: can a player now be in the box twice? (No — same box, second whistle. Draw what that should mean.)
3. **Go composite.** Open the [live composite example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/44-hierarchical-state.ddn&mode=explore) and find the two parallel regions. What real lifecycle in your world has two things happening at once inside one state?

**Common mistakes:**

- **Actions in state names.** "Charge the card" is a transition or an activity, not a state. If a thing can't *rest* there, it's not a state.
- **The unlabeled arrow.** A transition with no event means "it just happens" — magic. Every arrow needs its trigger.
- **The trap state.** No way out and not final? Users (and players) get stuck there. Walk every state's exits out loud.
- **Drawing the happy path only.** The machine's value is the weird arrows: cancel after ship, refund twice, goal during a penalty. If every path is the sunny one, you drew marketing, not a model.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [concept & model kinds](Ref-Kinds-Concept) · [control relations (what happens next)](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## UML 2.5.1 completeness (uml.statemachine@1, B1-057 / RFC-121)

`uml.statemachine@1` adds the full UML 2.5.1 state-machine surface; `state.flat@1`/`state.composite@1` stay installed unchanged:

- **Activities & internal transitions** — `x_state: { entry, exit, do, internal: […] }` renders the compartment under the state name; activity text is display text, never executed.
- **Pseudostates** — `state.history_shallow` (H), `state.history_deep` (H*), `state.junction` (dot), `state.choice` (diamond), `state.entrypoint` / `state.exitpoint` (border ring / ring-✕), `state.forkjoin` (bar), `state.terminate` (✕), with endpoint rules (`DDN-PJ161`) and frame-membership checks.
- **Full transition syntax** — `x_transition: { event, guard, effect }` renders `trigger [guard] / effect`; guards may be strings or lifecycle predicates; time triggers `after(…)`, `at(…)`, `when(…)` (`DDN-PJ162`).
- **Submachines** — `x_state.submachine: @ref` binds a state to another machine's top state, with «submachine» marking and entry/exit-point binding.
- Trace evaluation stays `state.flat@1`-only (`DDN-Q005`); executable actions, SCXML and formal conformance remain out of scope.

Worked example: [basics/77-uml-statemachine-complete.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-77-uml-statemachine-complete.svg) ([profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-statemachine-1.svg)).

## More like this

- **[UML — all fourteen families](Diagrams-UML)** · [What DDN doesn't do with UML yet](UML-not-supported)

- [Flowcharts](Diagrams-Flowcharts) · [Sequence and timing](Diagrams-Sequence) · [Timelines](Diagrams-Timelines) · [Decision tables](Diagrams-Decision-tables)

---

Applies to DDN 0.7.x.

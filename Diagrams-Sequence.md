# Sequence and timing diagrams

## 1. What they are

Two diagrams that live on the time axis:

A **sequence diagram** follows one conversation: who sends what to whom, in exact order. Participants stand at the top with vertical *lifelines*; numbered arrows are messages passing between them, time flowing downward.

![A sequence diagram: customer app, checkout and inventory exchanging numbered messages](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-sequence-1.svg)

A **timing diagram** is the stopwatch view: one horizontal band per participant, showing which state it's in at every moment — perfect when the *durations and overlaps* are the story.

![A timing diagram: two signal bands changing state over seconds](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-timing-1.svg)

## 2. What they're for

Sequence diagrams make **protocols checkable**. "The app submits, checkout reserves stock, inventory replies" — once it's drawn, everyone can see the missing reply, the chatty back-and-forth, the call that has no timeout. They're the standard way to walk through an API design before anyone codes it, and to reconstruct "what actually happens" when a bug spans three services.

Timing diagrams answer a different question: **is the choreography safe?** The walk light must start only after the car light is red; the amber must last long enough. When states of several things must line up in time, bands make misalignment visible at a glance.

## 3. Why these and not others

- **Sequence vs flowchart:** a [flowchart](Diagrams-Flowcharts) follows the *work* through one process; a sequence diagram follows the *messages* between several participants. One decision-maker → flowchart; several talkers → sequence.
- **Sequence vs DFD:** a [DFD](Diagrams-Data-flow) shows all flows at once with no order; sequence is one ordered exchange.
- **Timing vs state machine:** a [state diagram](Diagrams-States) shows *what* transitions are possible; a timing diagram shows *when* they actually happen on a shared clock.
- **Timing vs gantt:** a [timeline/gantt](Diagrams-Timelines) schedules dated tasks; timing diagrams plot abstract states against seconds or cycles.

## 4. Example use cases

- **Checkout flow:** app, checkout, inventory — submit, reserve, reply, audit, confirm ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/41-sequence-diagram.ddn&mode=explore)).
- **Login with MFA:** browser, app, identity provider, the risky "what if the code expires first" conversation.
- **Traffic lights:** car signal vs walk signal over a 70-second cycle ([live timing example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/47-timing-diagram.ddn&mode=explore)).
- **Hardware-ish handshakes:** request/acknowledge windows that must not overlap.

## 5. Meet the symbols

**The lifeline.** One per participant (`object ... { kind: service }` — any kind works; the lifeline comes from the profile). Participants appear left-to-right in declaration order, so put the initiator first.

**The message.** A solid arrow with a number and a label: `relation ... { kind: "uml.message" }`. Numbers follow declaration order top-to-bottom — the order you write them *is* the diagram. That's the delight of DDN sequence views: reading the source top to bottom is reading the conversation.

**The return.** A dashed arrow back: `x_return: true`. Returns make request/response pairs explicit — and drawing them forces the question "does this message ever get answered?"

**The self-message.** An arrow from a participant to itself: logging, auditing, internal bookkeeping. Small, but it's where "and then it quietly does X" becomes visible.

**The timing band (timing diagrams).** One row per participant; `x_states` is a list of `{ at, state }` points meaning "from this moment, in this state until the next point". Vertical changes line up across bands, so coordination (or its absence) jumps out. Time is an abstract numeric axis — seconds, cycles, whatever you declare.

## 6. Make it yourself

Reserving a book, as a sequence — three participants, returns, one self-message. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.sequence.library";

// Reserving a book online: three participants, one return, one self-message.
data flow {
    object member_app "Member app" { kind: application; }
    object catalogue "Catalogue service" { kind: service; }
    object notices "Notification service" { kind: service; }
    relation search "Search catalogue" @member_app -> @catalogue { kind: "uml.message"; }
    relation results "Matching books" @catalogue -> @member_app { kind: "uml.message"; x_return: true; }
    relation reserve "Reserve book" @member_app -> @catalogue { kind: "uml.message"; }
    relation hold "Place hold" @catalogue -> @catalogue { kind: "uml.message"; }
    relation notify "Email member" @catalogue -> @notices { kind: "uml.message"; }
    relation confirm "Reservation confirmed" @catalogue -> @member_app { kind: "uml.message"; x_return: true; }
}

view reserving "Reserving a book / sequence" {
    data: [@flow];
    projection { kind: sequence; profile: "uml.sequence@1"; }
    publication { size: content; fit: none; overflow: error; minimum_text: 8pt; }
}
```

And the crosswalk as a timing diagram:

```
ddn "0.5";
module "wiki.timing.lights";

// A crosswalk light as bands of state over seconds.
data lights {
    object cars "Car signal" { kind: application;
        x_states: [{ at: 0, state: "green" }, { at: 30, state: "amber" }, { at: 35, state: "red" }, { at: 70, state: "green" }];
    }
    object walkers "Walk signal" { kind: application;
        x_states: [{ at: 0, state: "wait" }, { at: 35, state: "walk" }, { at: 55, state: "flashing" }, { at: 70, state: "wait" }];
    }
}

view crosswalk "Crosswalk / timing in seconds" {
    data: [@lights];
    projection { kind: timing; profile: "uml.timing@1"; }
    publication { size: content; fit: none; overflow: error; minimum_text: 8pt; }
}
```

[Try the sequence example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/41-sequence-diagram.ddn&mode=explore) · [Try the timing example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/47-timing-diagram.ddn&mode=explore)

**Gentle next steps:**

1. **Lose the return.** Remove `x_return: true` from "Matching books" and Apply — the arrow turns solid. Which version tells the truer story of your protocol?
2. **Add the failure message.** Reservations can fail: add "Reservation failed" as a second return. In a real design review, this is the message everyone forgot.
3. **Break the safety rule.** In the timing view, move the walkers' `walk` to `at: 30` — walk now overlaps amber. The bands make the danger obvious; that's why this diagram exists.

**Common mistakes:**

- **Writing messages as essays.** "Submit order" beats "The app now submits the order to the checkout service". Labels are telegram-style for a reason — lifelines already say who.
- **No returns anywhere.** A conversation with no replies is a lecture. If you can't draw the return, you don't know your own protocol yet.
- **Sequence diagrams for everything.** One conversation per diagram. The tenth lifeline means you need two diagrams (or a [DFD](Diagrams-Data-flow)).
- **Timing bands with fake precision.** If you don't know whether amber is 4 or 5 seconds, the timing diagram is fiction. Use it when the numbers are real (or deliberately proposed).

## Message sequence charts (MSC / Z.120)

The ITU-T Z.120 message sequence chart is the standards-world sibling of the
sequence diagram — same lifelines and messages, slightly different furniture.
The `msc.basic@1` profile draws it with the same engine, plus the MSC
specials:

- **HMSC references** — a `«ref»` participant box that points at another
  chart instead of repeating it (`msc.hmscref` + a view binding), with
  `x_hmscref: { params: […] }` for the reference's actual parameter list.
- **Coregions** — a fragment where the enclosed messages may happen in any
  order (`coreg`).
- **Instance creation / stop** — a `create` sort starts a lifeline mid-chart;
  a `delete` sort ends it with the stop cross.
- **Message loss** — the `lost` sort: a message that vanishes, drawn with a
  free end.
- **Inline expressions** — small stadium boxes on a lifeline carrying a
  condition or note (state invariants).

Everything the sequence view checks applies here too (message sorts, fragment
nesting, timing constraints). MSC document interchange and formal ITU
conformance are out of scope. Example: `basics/93-msc.ddn` in the
[gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [interface & messaging kinds](Ref-Kinds-Interface) · [activity & process kinds](Ref-Kinds-Activity) · [control relations (what happens next)](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## UML 2.5.1 completeness (uml.sequence@2, B1-056 / RFC-120)

`uml.sequence@2` adds the full UML 2.5.1 interaction surface; `uml.sequence@1` stays installed unchanged, and a view using none of the new properties renders byte-identically:

- **Combined fragments** — `x_fragment` on the first covered message: `alt`, `opt`, `loop`, `break`, `par`, `neg`, `critical`, `seq`, `strict`, `ignore`, `consider`, `assert`, with per-operand guards, dashed separators and strict nesting (`DDN-PJ155`).
- **Gates** — `x_message.gate: source|target` attaches that endpoint to the enclosing fragment's frame edge (`DDN-PJ156`).
- **Creation & destruction** — `x_message.sort: create` draws the «create» arrow and the participant header at that row; `sort: delete` ends the lifeline with a ✕ (later messages to it are rejected).
- **Arrowheads** — `sort: synch` filled (default) vs `asynch` open; `sort: reply` is the dashed-open reply (same as `x_return: true`).
- **Lost & found** — `sort: lost|found`, self-anchored (`@a -> @a`) with the filled-circle free end.
- **Authorable activations** — `x_activation: [ { from: @msg, to: @msg } ]` draws explicit execution occurrences (`DDN-PJ158`).
- **State invariants** — `x_invariant: [ { after: @msg, label } ]` draws the stadium state symbol on the lifeline (`DDN-PJ157`); each entry may declare the Z.120 setting-vs-guarding split with `role: setting|guarding`.
- **Time/duration constraints** — `x_message.time` / `duration` in `{…}` form (`DDN-PJ159`).

Worked example: [basics/76-uml-sequence-complete.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-76-uml-sequence-complete.svg) ([profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-sequence-2.svg)). Deferred per RFC-120: region-local independent lifelines inside `par`, protocol verification, XMI.

## Communication, timing & interaction overview updates (B1-061 / RFC-125)

- **uml.communication@2** — combined fragments (`x_fragment` frames with operator pentagon over message routes) and `{…}` time/duration constraints beside message labels (DDN-PJ172).
- **uml.timing@2** — duration/slew annotations on states, `x_timeconstraint` constraints under lifelines, state compaction, and `uml.message` arrows between lifelines at `x_message.at` (DDN-PJ173).
- **uml.interaction_overview@2** — referenced interactions expand inline in the node; interaction-use gates/arguments via `x_use` (DDN-PJ174).

Worked example: [basics/81-uml-remainder.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg).

## More like this

- **[UML — all fourteen families](Diagrams-UML)** · [What DDN doesn't do with UML yet](UML-not-supported)

- [Flowcharts](Diagrams-Flowcharts) · [State machines](Diagrams-States) · [Timelines and gantt](Diagrams-Timelines) · [Data flow diagrams](Diagrams-Data-flow)

---

Applies to DDN 0.7.x.

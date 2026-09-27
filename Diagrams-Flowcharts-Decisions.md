# Flowcharts — decisions, loops and animated flows

The [first flowchart page](Diagrams-Flowcharts) covered the basic shapes and a single decision. This page goes one level deeper: how to think about branches, how loops work, and how to make the flow literally move.

## 1. What it is

Real processes aren't straight lines. They ask questions (decisions), they go around again (loops), and sometimes a reader needs to *see* the direction of travel (animation). A well-drawn decision or loop is the difference between a flowchart people trust and one they quietly ignore.

![A documented control flow with numbered cross-sheet references](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/flow-documented-2.svg)

## 2. What it's for

Decisions and loops are where processes hide their bugs. "Try the payment… and then?" is a question every real system must answer, and the flowchart forces you to answer it on paper: what happens on the *no* path, who can get stuck, where does the loop end. Teams that draw the loop discover the missing escape hatch; teams that don't, ship it.

Animation serves a different job: **presenting**. On a projector, a moving marker makes "which way does this go?" impossible to get wrong, and stepping hop by hop turns a diagram into a walkthrough.

## 3. Why this one and not another one

- Lots of branching that's really *rules* ("if severity is high and score < 5, quarantine")? That's a [decision table](Diagrams-Decision-tables) — a grid beats a thicket of diamonds.
- A thing moving through named states over time (draft → submitted → closed)? That's a [state machine](Diagrams-States), not a flowchart.
- Steps happening *in parallel* with forks and joins? Look at UML activity diagrams ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/45-activity-diagram.ddn&mode=explore)) — flowcharts are single-threaded at heart.

## 4. Example use cases

- **Payment retry:** declined → fix card → try again (the example below — with an escape after N tries in the real world).
- **Returns with inspection loops:** failed inspection → rework → inspect again.
- **Approval chains with rejection paths:** every "approved?" needs a drawn "rejected" route.
- **Presented pipelines:** an order flow with moving markers for a team demo ([live animated example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore)).
- **Documented cross-sheet flows:** big processes split over pages with numbered references ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) — "21 / Documented cross-sheet control flow").

## 5. Meet the symbols

**The decision, properly.** A diamond with **at least two named branches**. In DDN this is enforced: each exit relation carries `x_diagram: { branch: "approved" }`, and unnamed or duplicate branch names are an error (`DDN-PF009`). Why so strict? Because the branch name *is* the rule. "Yes/no" is the minimum; "approved/declined" is better — the reader shouldn't have to remember what the question was.

**The loop.** Just an arrow that goes back upstream: fix → pay again. Two honest rules:

1. **Every loop needs a way out.** Somewhere, a decision must eventually send the flow toward an end. DDN checks that every symbol can reach a start and an end (`DDN-PF010`) — a loop with no exit is caught before it ships. (Ask me how I know: this page's own example failed that check on the first try because "Try payment" never connected to its decision. The diagram was right to complain.)
2. **Say what changes each time around.** If nothing changes, the loop is infinite in real life, not just on paper. A counter, a status, a smaller remaining pile — name it on the arrow if you can.

**Motion markers.** Any relation can carry `motion: flow` — a marker (circle, or `marker: square` with a size and colour) that travels the line at a given `speed`, or a `rate` for a stream of particles. There's also `motion: pulse`, which animates the line's colour instead of moving a marker — good for "this link is alive" without implying direction of travel. The tool's [animation drawer](Guide-Using-the-tool) pauses, steps one hop, and re-times playback; exports keep the motion unless you untick it (or render with `--no-motion` for print).

## 6. Make it yourself

A complete coffee-order flow: a decision, a declined path, and a retry loop. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.flow.loops";

// Ordering coffee online: a decision, a retry loop, and motion on the flow.
data order {
    object start "Open the app" { kind: "flow.start"; }
    object pick "Pick your drink" { kind: "flow.process"; }
    object pay "Try payment" { kind: "flow.process"; }
    object paid "Payment OK?" { kind: "flow.decision"; }
    object fix "Fix card details" { kind: "flow.process"; }
    object make "Barista makes it" { kind: "flow.process"; }
    object done "Pick up your drink" { kind: "flow.end"; }
    relation s1 "choose" @start -> @pick { kind: "flow.next"; }
    relation s2 "checkout" @pick -> @pay { kind: "flow.next"; }
    relation s2b "charge the card" @pay -> @paid { kind: "flow.next"; }
    relation s3 "yes" @paid -> @make { kind: "flow.next"; x_diagram: { branch: "approved" }; }
    relation s4 "no" @paid -> @fix { kind: "flow.next"; x_diagram: { branch: "declined" }; }
    relation s5 "retry" @fix -> @pay { kind: "flow.next"; }
    relation s6 "order up" @make -> @done { kind: "flow.next"; }
}

view coffee "Coffee order / decisions and loops" {
    data: [@order];
    projection { kind: graph; profile: "flow.basic@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try it animated](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/71-flow-traces.ddn&mode=explore) · [Try the documented cross-sheet style](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore)

**Gentle next steps:**

1. **Cap the loop.** Real systems give up after three tries. Add a second decision after *Fix card details*: "Tries left?" with `yes` looping back and `no` going to a new "Order cancelled" end. Notice the flow now has two ends — that's allowed, and honest.
2. **Add motion.** Put `motion: flow;` on the `s3` (approved) relation and Apply — the happy path starts moving. Then open the [motion showcase](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore) and read its source for particle streams and pulses.
3. **Stress-test it.** Delete `s2b` and Apply. You should get `DDN-PF010` — the profile proving every box can reach the end. Put it back.

**Common mistakes:**

- **The "and then what?" branch.** Every decision exit drawn, labelled, and leading somewhere — no arrows fading into the margin.
- **A loop that can't end.** If the only escape from a loop is "eventually it works", you don't have a process, you have a hope. Draw the give-up path.
- **Decision diamonds used as traffic cops.** "Do A, B and C" isn't a decision — three plain steps in a row. Diamonds are for questions with *different* consequences.
- **Animating everything.** Motion is highlighter ink: one moving path says "watch this"; twelve moving paths say nothing. Animate the flow you're explaining.
- **Fighting the checks.** `DDN-PF008/9/10` feel picky until the day they catch a real hole in a real process — then they're the whole point.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [activity & process kinds](Ref-Kinds-Activity) · [control relations (what happens next)](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- **[BPMN — all four families](Diagrams-BPMN)**

- [Flowcharts (basics)](Diagrams-Flowcharts) · [State machines](Diagrams-States) · [Decision tables](Diagrams-Decision-tables) · [Data flow diagrams](Diagrams-Data-flow)

---

Applies to DDN 0.7.x.

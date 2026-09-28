# Flowcharts

## 1. What it is

A flowchart is a map of *doing*. Boxes are steps, arrows are "and then", and diamonds are questions with more than one way out. Follow the arrows from start to end and you've walked the process — without anyone having to explain it out loud.

![A flowchart: a purchasing control flow with a decision and two paths](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/flow-basic-1.svg)

## 2. What it's for

Flowcharts make a process **checkable**. Once the steps are boxes on a page, the holes show themselves: Who approves this? What happens when the answer is no? Where does it *end*? Teams discover forgotten cases in front of a flowchart that three meetings missed.

They're also the universal hand-off picture. Nobody needs training to read one — start at the start, follow the arrows. When the audience ranges from new hires to auditors to a supplier's support desk, a flowchart is the common language.

## 3. Why this one and not another one

- Use a flowchart for *doing* steps; use an **[ER diagram](Diagrams-ERD)** for *storing* facts. "Refund the customer" is flowchart territory; "a customer has many orders" is ERD territory.
- Use a **sequence diagram** when the story is *who talks to whom, in what order* — a flowchart follows the work, a sequence diagram follows the messages.
- Use a **state diagram** when one thing moves through named states (open → shipped → delivered) rather than a process moving through steps.
- If there's no sequence — just connections — you want a graph or network diagram, not a flow.

## 4. Example use cases

- **Returns desk:** inspect, decide, restock or write off — the example below.
- **Purchasing control:** request, approve, order, receive, post ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — the picture at the top).
- **Password reset:** request, verify, allow or deny, log the attempt.
- **Making tea:** the tiny one from [Your first diagram](Guide-Your-first-diagram).
- **Order pipeline with motion:** arrows that actually move, so the direction of flow is unmistakable ([live animated example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore)).

## 5. Meet the symbols

**The pill (start / end).** Rounded ends mark where the flow begins (`flow.start`) and where it finishes (`flow.end`). Every path should be traceable from a start to an end — if a path just stops, the flowchart is hiding a case.

**The rectangle (process).** `flow.process` — somebody or something *does* something: "Inspect the item". The workhorse shape. Keep its label a verb phrase and the chart reads like instructions.

**The diamond (decision).** `flow.decision` — a question with labelled exits: yes/no, approved/rejected. In DDN, a decision **must** name its branches (the tool enforces it — unlabelled branches are an error, `DDN-PF009`), because a diamond with a mysterious "other exit" is where processes go to be misunderstood.

**The document and subprocess shapes.** `flow.document` (a piece of paper or record enters the story) and `flow.subprocess` (a step that's really a whole other flowchart in a trench coat). Use them when the difference matters to the reader.

**The arrows (`flow.next`).** Plain "and then". The label says what travels or why: "Approved", "scan in". Arrows may cross; crossings are *not* connections — the chart's legend and the arrowheads tell you what actually joins.

**Colour and motion.** DDN can tint relations by kind and animate flow markers along the arrows. Motion earns its keep here: watching a marker travel the path makes direction and sequence impossible to misread on a projector.

## 5b. The full ISO 5807 symbol set

The `flow.iso5807@1` profile ships the complete ISO 5807 (1985) flowchart
vocabulary — everything above, plus these specialist shapes:

- **Manual input** (sloped-top box) — data entered by hand; **manual
  operation** (trapezoid) — a step a person does by hand.
- **Preparation** (hexagon) — setup before the real work; **display** (flag
  with a curved side) — information shown to someone; **delay** (D-shape) —
  waiting time.
- **Loop start / loop end** (hexagons) — mark the top and bottom of a repeat
  block ("for each tote … next tote").
- **Merge** (down-pointing triangle) — several flows join; **extract**
  (up-pointing triangle) — one flow splits out.
- **Card** (clipped-corner box) — a punched-card or card-file step;
  **collate** (ellipse with an X) — gather items into groups; **sort**
  (ellipse with a bar) — order them.
- **Parallel mode** (box with twin bars) — work that runs at the same time.

The structure rules are the same as the basic profile: one start, at least
one end, arrows named where they leave a decision. See the warehouse example
`basics/91-iso5807-flowchart.ddn` in the
[gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## 6. Make it yourself

A complete returns-desk flowchart — one decision, two paths, one ending. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.flowchart.returns";

// Returning an online order: one decision, two paths.
data returns {
    object start "Parcel arrives" { kind: "flow.start"; }
    object inspect "Inspect the item" { kind: "flow.process"; }
    object ok "Item resellable?" { kind: "flow.decision"; }
    object restock "Restock the shelf" { kind: "flow.process"; }
    object refund_only "Refund, no restock" { kind: "flow.process"; }
    object done "Customer refunded" { kind: "flow.end"; }
    relation s1 "scan in" @start -> @inspect { kind: "flow.next"; }
    relation s2 "check" @inspect -> @ok { kind: "flow.next"; }
    relation s3 "yes" @ok -> @restock { kind: "flow.next"; x_diagram: { branch: "yes" }; }
    relation s4 "no" @ok -> @refund_only { kind: "flow.next"; x_diagram: { branch: "no" }; }
    relation s5 "back in stock" @restock -> @done { kind: "flow.next"; }
    relation s6 "write-off" @refund_only -> @done { kind: "flow.next"; }
}

view returns_flow "Online returns desk" {
    data: [@returns];
    projection { kind: graph; profile: "flow.basic@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the animated version of a flow live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/70-motion-relations.ddn&mode=explore)

The `profile: "flow.basic@1"` line is what makes it a proper flowchart — the right shapes for each kind, and the rule that decisions must name their branches (`x_diagram: { branch: "yes" }`).

**Gentle next steps:**

1. **Add a step.** Put "Photograph the item" between *Parcel arrives* and *Inspect the item* — one new object, one rerouted arrow.
2. **Add a third branch.** Some items go back to the supplier: add the box, add a third relation out of the decision with its own `branch` name.
3. **Animate it.** Open the [motion example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/71-flow-traces.ddn&mode=explore) to see flow traces, then look at its source to see how motion is declared.
4. **Change a colour.** Open the appearance drawer and try a palette — notice your source didn't change.

**Common mistakes:**

- **Unlabelled decision exits.** "Yes" and "no" (or better: "approved" / "rejected") every time. DDN makes you do it; your readers thank it.
- **A path that never ends.** Every route should reach a `flow.end`. If it can't, you've found a missing case in the real process — that's the diagram doing its job.
- **Steps that are secretly decisions.** "Check the item and maybe restock it" is two shapes: a process, then a diamond. One job per box.
- **Twenty boxes in one chart.** Split big flows at natural hand-offs; `flow.subprocess` points to the detail chart. Several small views beat one wall of boxes.
- **Arrows everywhere.** If your chart is spaghetti, the *process* may be tangled, not the drawing. Straighten the steps first.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [activity & process kinds](Ref-Kinds-Activity) · [control relations (what happens next)](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## UML activity diagrams (uml.activity@2, B1-060 / RFC-124)

`uml.activity@2` adds the full UML 2.5.1 activity surface; `uml.activity@1` stays installed unchanged:

- **Decision vs merge** — `flow.merge` is a separate diamond (≥2 in, exactly 1 out; `DDN-PJ167`); decisions keep named branches.
- **Pins** — ports on actions with `x_pin: { set, streaming }`: attached pins draw at edge endpoints, border pins draw unattached, streaming pins filled, parameter-set names beside.
- **Signals & time** — `flow.sendsignal` (convex pentagon), `flow.acceptsignal` (concave pentagon), `flow.timeevent` (hourglass).
- **Flow final** — `flow.flowfinal` (⊗) distinct from the activity final.
- **Interruptible regions** — frames with `x_interruptible: true` (dashed roundrect); interrupting edges (`x_interrupt: true`) and exception handlers (`x_exception: true`) draw as lightning bolts.
- **Structured/expansion regions** — frames with `x_structured: { mode: structured|iterative|parallel }` («mode» keyword); connector circles are the existing `flow.connector`.

Worked example: [basics/80-uml-activity.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-80-uml-activity.svg) ([profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-activity-2.svg)).

## More like this

- **[BPMN — all four families](Diagrams-BPMN)**

- **[UML — all fourteen families](Diagrams-UML)** · [What DDN doesn't do with UML yet](UML-not-supported)

- [ER diagrams](Diagrams-ERD) · [Charts](Diagrams-Charts)
- [Designing visually](Guide-Designing-visually) — flowcharts are the nicest thing to build by clicking.

---

Applies to DDN 0.7.x.

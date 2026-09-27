# CMMN case diagrams

CMMN (Case Management Model and Notation) is the OMG standard for *cases* — work that doesn't follow a fixed recipe, like handling an insurance claim or investigating an incident, where people decide on the spot what happens next. DDN ships full CMMN 1.1 notation through the `cmmn.complete@1` profile.

![A CMMN case diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/cmmn-complete-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Case plan model** — the clipboard-shaped container holding the whole case; exactly one per case diagram.
- **Tasks** — plain tasks, human tasks, process tasks and decision tasks. Decorator badges say what kind of work it is: `!` required, a circular arrow for repetition, a hand for manual activation, a check for completion. Discretionary tasks (the ones case workers *may* do) and non-blocking human tasks draw dashed.
- **Event listeners** — a timer (hourglass) fires on a clock, a user event (circle with a person) waits for a human.
- **Sentries** — the small diamonds are criteria: "when X, this item can start/leave". A sentry has an *on-part* (the event or document that triggers it) and an *if-part* (the condition text inside the diamond), and it sits right on the border of the plan item it guards.
- **Stages and milestones** — stages group work (dashed when discretionary, `+` when collapsed); milestones are the rounded goals.
- **Case file items** — the documents and data the case works with, drawn as folded documents.
- **Planning tables** — a dashed table attached to the top of a stage or task listing its discretionary items.
- **Dependencies** — dashed open-arrow lines between plan items.

## What CMMN doesn't do here

CMMN XML file interchange, running a case engine, and formal OMG certification are out of scope — the same boundary the [UML exclusions page](UML-not-supported) explains. DDN draws and validates the notation; it does not execute cases.

## Elements & relations used

Every symbol is in the reference: [activity & process kinds](Ref-Kinds-Activity) · [control relations](Ref-Relations-Control) · [dependency relations](Ref-Relations-Dependency) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [BPMN — all four families](Diagrams-BPMN) · [Flowcharts](Diagrams-Flowcharts) · [UML — all fourteen families](Diagrams-UML) · [Decision tables](Diagrams-Decision-tables)

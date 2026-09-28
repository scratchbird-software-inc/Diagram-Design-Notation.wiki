# Petri nets

A Petri net (ISO/IEC 15909) is the classic model of *things moving through a system*: places hold tokens, transitions fire and move them. DDN ships the notation through the `petri.basic@1` profile — drawing and checking only, no analysis.

![A producer/consumer Petri net rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/petri-basic-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Place** (circle) — a state or store. Its **marking** is the tokens inside: up to five draw as dots, more draw as a count.
- **Transition** (bar) — the event that moves tokens.
- **Arc** — a plain arrow. A **weight** greater than one prints beside the arrowhead.
- **Inhibitor arc** — ends in a small open circle: the transition can only fire when the place is *empty*.
- **Test / read arc** (dashed) — reads a place without consuming.

## The rules that get checked

- The graph is **bipartite**: arcs run only between a place and a transition — never place-to-place or transition-to-transition. Inhibitors must start at a place.
- Token counts are zero or more, weights are one or more — anything else is rejected at the door.

## What Petri nets don't do here

**No analysis.** Reachability, coverability, liveness — that's evaluation territory, the same boundary the [UML exclusions page](UML-not-supported) explains. No PNML interchange either. DDN draws and validates the net; it does not run it.

## Elements & relations used

Every symbol is in the reference: [concept kinds](Ref-Kinds-Concept) · [activity & process kinds](Ref-Kinds-Activity) · [flow relations](Ref-Relations-Flow) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [State machines](Diagrams-States) · [Flowcharts](Diagrams-Flowcharts) · [EPC chains](Diagrams-EPC)

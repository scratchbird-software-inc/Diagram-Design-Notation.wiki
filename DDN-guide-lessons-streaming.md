![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Event distribution / streaming integration

Producers, topics and consumers of an event stream: who publishes what, who subscribes, and the contracts between them.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F12-streaming.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F12-streaming.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F12-streaming.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/12-streaming.ddn)

## Why use it?

Streaming systems fail on contracts, not on brokers; the diagram is where the contract gets reviewed.

## When it helps

Designing or auditing event-driven integration.

## How to read it

- Topics are the joints: everything else attaches to them.

- Consumers read at their own pace — the diagram shows subscriptions, not delivery guarantees.

## What you need

- The event types

- Producers and consumers per topic

- Schema/contract owners

## Things to check

- Do not draw point-to-point links around the broker — it hides the coupling the topics create.

- Do not leave the schema owner off a topic.

**Scope of this diagram**

Integration documentation; no throughput, ordering or replay semantics are modeled.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/streaming.html). Current contract: `ddn-next-1`, utility API 1.0.

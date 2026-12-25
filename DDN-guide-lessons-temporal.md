![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Valid-time and recorded-time model

Bitemporal data: when a fact was true (valid time) versus when we learned it (record time), modeled explicitly.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F14-temporal.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F14-temporal.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F14-temporal.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/14-temporal.ddn)

## Why use it?

Most "history" tables answer only one of those questions; the diagram keeps both honest.

## When it helps

Designing audit trails, corrections, or any as-of reporting.

## How to read it

- Each fact carries two clocks; reads pick a point on each.

- A correction adds a row — it never edits the past in place.

## What you need

- The facts that change

- Both time dimensions per fact

- The as-of questions to answer

## Things to check

- Do not overwrite a fact when you mean to correct it.

- Do not confuse "when it happened" with "when it was entered".

**Scope of this diagram**

Model documentation; no temporal query evaluation.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/temporal.html). Current contract: `ddn-next-1`, utility API 1.0.

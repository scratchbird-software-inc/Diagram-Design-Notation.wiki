![System in its surroundings: Shows a system and the people and systems around it.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/c4-context-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# System context — C4-style

The system in its world: users, neighbouring systems, and the interactions at the boundary.

[c4.context@1](DDN-reference-profiles-c4-context-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F25-c4-views.ddn&view=context&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F25-c4-views.ddn&view=context&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F25-c4-views.ddn&view=context&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/25-c4-views.ddn)

## Why use it?

Every architecture conversation should be able to start on one page.

## When it helps

Introducing a system to anyone new — the first diagram of any review.

## How to read it

- The system is one box; everything interesting is what touches it.

- Arrows are responsibilities: who uses it for what, what it uses for what.

## What you need

- The system name

- Its users and neighbours

- The boundary interactions

## Things to check

- Do not show internals here — that is the container view's job.

- Do not omit a dependency because it is "just a library".

**Scope of this diagram**

C4-style equivalent: the visual idiom, not a C4 certification.

## Work with the converted example

- Open the viewer and select `context`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/c4-context.html). Current contract: `ddn-next-1`, utility API 1.0.

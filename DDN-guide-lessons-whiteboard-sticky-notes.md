![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Whiteboard wall — sticky notes and string

The collaborative workshop idiom: free-form sticky notes in six paper colours, push-pins and tape, with sagging string relations between the notes they connect.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F109-whiteboard-workshop.ddn&view=workshop&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F109-whiteboard-workshop.ddn&view=workshop&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F109-whiteboard-workshop.ddn&view=workshop&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/109-whiteboard-workshop.ddn)

## Why use it?

Early workshops die in record-keeping tooling; a sticky note carries one thought and no structure, so the wall stays at the speed of the conversation.

## When it helps

Discovery workshops, brainstorming, affinity grouping, retrospectives — anywhere the model is not yet agreed.

## How to read it

- Each note is its body text only — no name header, no fields, no kind chip; the paper colour, pins and tape are the view's background colour and decorations.

- A string relation sags like pinned thread: it says "these two belong together" and nothing more.

## What you need

- One thought per note

- Background colour and decorations (pin, tape) on each note

- String routing on the view

## Things to check

- Do not put fields on a sticky note — the moment a note has rows it is an entity and should be modelled as one.

- String is presentation routing: it carries the relation, never adds meaning to it.

**Scope of this diagram**

Six declared paper colours and the pin/tape decorations; free placement on an infinite canvas is a host-tool concern, the wall uses declared layout.

## Work with the converted example

- Open the viewer and select `workshop`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/whiteboard-sticky-notes.html). Current contract: `ddn-next-1`, utility API 1.0.

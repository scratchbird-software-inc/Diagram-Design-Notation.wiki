![Timeline: Puts events in the order they happened or will happen.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/timeline-basic-1.svg)

[Field guide](DDN-guide)  / Time, composition and linked documentation

# Roadmap timeline — phases on one axis

A programme roadmap: phases as bars on one time axis, the gating dependencies between them declared.

[timeline.basic@1](DDN-reference-profiles-timeline-basic-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Froadmap.ddn&view=roadmap&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Froadmap.ddn&view=roadmap&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Froadmap.ddn&view=roadmap&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/roadmap.ddn)

## Why use it?

A roadmap is the schedule at phase granularity — sequence and overlap are the argument, task tracking lives elsewhere.

## When it helps

Programme communication: steering packs, planning baselines, dependency-aware phasing.

## How to read it

- Each bar is a phase with declared start and end dates; arrows are the finish-to-start gates.

- Overlap between bars is a declared choice — find the gate that still holds across it.

## What you need

- The phases with start/end dates

- The gating dependencies

- The status per phase

## Things to check

- Do not track tasks on the roadmap — one bar per phase, or it stops being one.

- A phase with no gate in or out is either the boundary of the programme or a missing dependency.

**Scope of this diagram**

Declared dates and dependencies (finish-to-start validated); capacity and criticality analysis belong to the PERT chapter.

## Work with the converted example

- Open the viewer and select `roadmap`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/timeline-roadmap.html). Current contract: `ddn-next-1`, utility API 1.0.

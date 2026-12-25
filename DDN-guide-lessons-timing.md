![Timing: Shows how things change state along a time line.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-timing-1.svg)

[Field guide](DDN-guide)  / Standards families

# UML timing diagram

Lifelines as state waveforms over a shared time axis, with duration and time constraints marked.

[uml.timing@1](DDN-reference-profiles-uml-timing-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F47-timing-diagram.ddn&view=timing&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F47-timing-diagram.ddn&view=timing&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F47-timing-diagram.ddn&view=timing&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/47-timing-diagram.ddn)

## Why use it?

Some contracts live in the fourth dimension; the timing diagram is the only UML view that draws them directly.

## When it helps

Real-time behaviour, protocol timing, SLA-shaped constraints.

## How to read it

- Each row is one lifeline; the step line is its state over time.

- Braces and arrows annotate durations — they are constraints, not measurements.

## What you need

- The lifelines and their states

- The time scale

- The duration/time constraints

## Things to check

- Do not mix scales between rows without saying so.

- A constraint with no units is an argument waiting to happen.

**Scope of this diagram**

Declared timing with constraint validation; no simulation or schedulability analysis is performed.

## Work with the converted example

- Open the viewer and select `timing`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/timing.html). Current contract: `ddn-next-1`, utility API 1.0.

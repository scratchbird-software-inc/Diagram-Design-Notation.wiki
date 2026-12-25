![Message sequence, newer rules: The same, checked against newer rules.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-sequence-2.svg)

[Field guide](DDN-guide)  / Processes, interactions and lifecycle

# UML sequence diagram with combined fragments

A full UML sequence diagram: lifelines, messages, combined fragments (alt/opt/loop), gates and time constraints.

[uml.sequence@2](DDN-reference-profiles-uml-sequence-2) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F76-uml-sequence-complete.ddn&view=fragments&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F76-uml-sequence-complete.ddn&view=fragments&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F76-uml-sequence-complete.ddn&view=fragments&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/76-uml-sequence-complete.ddn)

## Why use it?

Sequence diagrams are where protocol assumptions get written down and found out.

## When it helps

Specifying or reviewing message order between components.

## How to read it

- Vertical position is time; fragments bracket the conditional parts.

- A guard you cannot state in words does not belong on the diagram.

## What you need

- The lifelines

- The messages in order

- The fragments and their guards

## Things to check

- Do not use a fragment when you mean a separate diagram.

- Do not leave a reply message unanswered without saying so.

**Scope of this diagram**

Notation coverage; interactions are trace descriptions, not executable models.

## Work with the converted example

- Open the viewer and select `fragments`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [State invariants variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F76-uml-sequence-complete.ddn&view=states&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/sequence-fragments.html). Current contract: `ddn-next-1`, utility API 1.0.

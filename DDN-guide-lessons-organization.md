![Organisation chart: Shows who reports to whom.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/org-tree-1.svg)

[Field guide](DDN-guide)  / Hierarchies, maps and symbol libraries

# Organization chart

Reporting lines as a tree: units and roles, top down, with names and titles in the boxes.

[org.tree@1](DDN-reference-profiles-org-tree-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F26-org-chart.ddn&view=org&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F26-org-chart.ddn&view=org&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F26-org-chart.ddn&view=org&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/26-org-chart.ddn)

## Why use it?

Escalation paths and span-of-control questions are answered by the shape before anyone reads a name.

## When it helps

Onboarding docs, reorg proposals, RACI context (who the letters are).

## How to read it

- Each box is a role or unit; the line above is its manager.

- Wide layers are wide spans; deep chains are slow escalations.

## What you need

- The roles

- The reporting lines

## Things to check

- Do not draw dotted-line influence as a reporting line — mark it differently or omit it.

- A box with two managers is a matrix claim; draw it deliberately.

**Scope of this diagram**

Declared hierarchy; HR-system accuracy is documented, not synchronised.

## Work with the converted example

- Open the viewer and select `org`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/organization.html). Current contract: `ddn-next-1`, utility API 1.0.

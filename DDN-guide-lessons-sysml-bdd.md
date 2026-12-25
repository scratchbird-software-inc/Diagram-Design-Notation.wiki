![System blocks, newer rules: The same, checked against newer rules.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/sysml-bdd-2.svg)

[Field guide](DDN-guide)  / Standards families

# SysML block definition diagram

Blocks, their properties (parts, values, references) and the relationships between blocks: composition, generalisation, association.

[sysml.bdd@2](DDN-reference-profiles-sysml-bdd-2) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F85-sysml-blocks.ddn&view=bdd&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F85-sysml-blocks.ddn&view=bdd&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F85-sysml-blocks.ddn&view=bdd&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/85-sysml-blocks.ddn)

## Why use it?

The BDD is the system's nouns and their structure — every other SysML view hangs off these definitions.

## When it helps

Systems architecture decomposition, from vehicle-scale down to a single assembly.

## How to read it

- Blocks are boxes with compartments; filled-diamond lines are composition (owned parts).

- Read multiplicities on part ends — they bound the internal block diagram.

## What you need

- The blocks

- Their properties

- The structural relationships

## Things to check

- Do not confuse composition (part-of, one owner) with reference (used-by).

- A part with no multiplicity is an under-specified IBD waiting to happen.

**Scope of this diagram**

Declared structure with SysML well-formedness validation; no analysis or simulation is implied.

## Work with the converted example

- Open the viewer and select `bdd`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/sysml-bdd.html). Current contract: `ddn-next-1`, utility API 1.0.

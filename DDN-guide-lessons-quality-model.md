![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Requirements, governance and enterprise review

# Example-driven data-quality specification

Data-quality rules as examples: the checks a dataset must pass, stated against concrete records.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F21-quality.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F21-quality.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F21-quality.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/21-quality.ddn)

## Why use it?

Rules stated on real examples get implemented; rules stated in prose get admired.

## When it helps

Defining acceptance for a data product or feed.

## How to read it

- Each rule names the check, the records it guards, and what failure means.

- A rule without a severity is an opinion.

## What you need

- The dataset

- The rules per field/record

- Failure severities

## Things to check

- Do not write rules you cannot point at a record for.

- Do not make everything a warning — then nothing is.

**Scope of this diagram**

Specification documentation; the checks are stated, not executed by this view.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/quality-model.html). Current contract: `ddn-next-1`, utility API 1.0.

![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Embedding, vector and model lineage

Lineage for derived artifacts: embeddings, features and models — what they were built from and when.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F16-vector-lineage.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F16-vector-lineage.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F16-vector-lineage.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/16-vector-lineage.ddn)

## Why use it?

A model you cannot trace to its training data is a liability, not an asset.

## When it helps

Governing ML artifacts, features and their inputs.

## How to read it

- Same rules as data lineage, plus version and owner on every artifact.

- A feature with no recorded source is an assumption with a GPU bill.

## What you need

- The source datasets

- Feature/model artifacts

- Versions and owners

## Things to check

- Do not let "the pipeline" be a single anonymous box.

- Do not version the model without versioning its inputs.

**Scope of this diagram**

Declared lineage; no evaluation of the models themselves (inference is out of scope by decision).

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/vector-lineage.html). Current contract: `ddn-next-1`, utility API 1.0.

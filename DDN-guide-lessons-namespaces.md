![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Catalog, database and schema organization

Namespace hierarchy: catalogs, databases and schemas, and where each object lives in it.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F09-namespaces.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F09-namespaces.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F09-namespaces.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/09-namespaces.ddn)

## Why use it?

Ownership and environment boundaries live in namespaces; getting them on paper prevents "it worked in dev".

## When it helps

Organizing many objects across environments, teams or catalogs.

## How to read it

- Nesting is ownership: an object has exactly one home.

- Cross-namespace references are explicit, annotated contracts.

## What you need

- The environments

- Object homes

- Reference rules across boundaries

## Things to check

- Do not let objects drift between namespaces without a migration note.

- Do not hide cross-namespace dependencies in names.

**Scope of this diagram**

Organizational documentation; no deployment is performed from this view.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/namespaces.html). Current contract: `ddn-next-1`, utility API 1.0.

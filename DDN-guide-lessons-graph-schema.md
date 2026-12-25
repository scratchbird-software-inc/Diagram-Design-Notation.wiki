![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Property-graph schema

Nodes and edges with properties: the schema of a property graph, including which labels and properties exist.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F06-graph-schema.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F06-graph-schema.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F06-graph-schema.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/06-graph-schema.ddn)

## Why use it?

Graph stores still need contracts — "schemaless" without a written agreement becomes archaeology.

## When it helps

Designing or reviewing a property-graph model (nodes, edge types, properties).

## How to read it

- Node labels are types; edge labels are typed relationships.

- Properties attach to the node or edge that owns them.

## What you need

- Node labels

- Edge types and their directions

- Property sets per label

## Things to check

- Do not model every relationship as a generic "related" edge.

- Do not store on an edge what belongs to the node.

**Scope of this diagram**

Declared schema only; no graph query execution.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/graph-schema.html). Current contract: `ddn-next-1`, utility API 1.0.

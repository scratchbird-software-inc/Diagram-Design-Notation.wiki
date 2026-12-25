![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Connector presentation — color, weight and pattern

Registered line and stroke properties change presentation while a connection retains its semantic role and endpoints.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fline-properties.ddn&view=main&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fline-properties.ddn&view=main&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fline-properties.ddn&view=main&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/line-properties.ddn)

## Why use it?

Emphasis that lives in a viewer's session-preview CSS vanishes on export; declared in the model, a thicker dashed boundary or a coloured flow survives publication and hand-off.

## When it helps

A de-emphasised or highlighted flow (dotted, coloured), a heavier element boundary, a tinted card fill — paint distinctions that are not registry semantics.

## How to read it

- Read the relation role and endpoint markers before relying on color.

- View and occurrence settings can change presentation within their property contract.

- Routing geometry and semantic endpoint selection are distinct from stroke styling.

## What you need

- The connection role

- Source and target definitions

- Applicable presentation properties

## Things to check

- Color alone is an unreliable semantic distinction.

- A heavier or dashed line must not silently change the relation type.

**Scope of this diagram**

Use only the applicable codex properties; the profile still controls legal connections.

## Work with the converted example

- Open the viewer and select `main`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/line-properties.html). Current contract: `ddn-next-1`, utility API 1.0.

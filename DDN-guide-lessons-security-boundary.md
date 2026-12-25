![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Requirements, governance and enterprise review

# Trust and data-handling boundaries

Trust zones and what may cross them: classification per zone, and the explicit gates between zones.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F18-security.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F18-security.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F18-security.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/18-security.ddn)

## Why use it?

Security reviews fail on unstated boundaries; the diagram forces every crossing to have a name.

## When it helps

Threat modeling, compliance reviews, or designing data flows across trust levels.

## How to read it

- Zones carry classification labels; every arrow crossing a zone edge is a gate with a rule.

- Inside a zone, flows are routine; between zones, they are decisions.

## What you need

- The zones and their classifications

- The gates and their rules

- What data may never cross

## Things to check

- Do not mark a boundary as trusted because it is inconvenient to gate.

- Do not let a "temporary" bridge become the permanent path.

**Scope of this diagram**

Boundary documentation; no security evaluation or certification is implied.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/security-boundary.html). Current contract: `ddn-next-1`, utility API 1.0.

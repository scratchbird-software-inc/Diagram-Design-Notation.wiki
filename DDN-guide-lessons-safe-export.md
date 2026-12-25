![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Authorized export — hiding is not redaction

A private source view next to its allowlisted public export: the public view shows exactly what the allowlist names.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F14-authorized-export.ddn&view=private&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F14-authorized-export.ddn&view=private&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F14-authorized-export.ddn&view=private&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/14-authorized-export.ddn)

## Why use it?

Hidden elements still ship in the SVG source unless the export excludes them — hiding is not redaction, exclusion is.

## When it helps

External publication of internal models: customer-facing diagrams, tenders, regulatory submissions.

## How to read it

- The private view shows everything; the public variant renders only the allowlisted elements and relations.

- Anything not on the allowlist is absent from the export artefact — check the variant, then the export.

## What you need

- The full model

- The publication allowlist

- The export path

## Things to check

- Do not publish the private SVG because "it looks clean" — inspect the allowlisted export instead.

- Labels on allowlisted elements can still leak: review wording, not just membership.

**Scope of this diagram**

Allowlist-based exclusion at render/export time; legal review of what may be published remains a human act.

## Work with the converted example

- Open the viewer and select `private`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Allowlisted publication variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F14-authorized-export.ddn&view=public&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/safe-export.html). Current contract: `ddn-next-1`, utility API 1.0.

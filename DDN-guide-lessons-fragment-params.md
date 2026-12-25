![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Reusable templates — shared structure and explicit parameters

Reusable definitions and registered templates reduce repetition while retaining explicit identity and source ownership.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ffragment-params.ddn&view=main&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ffragment-params.ddn&view=main&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ffragment-params.ddn&view=main&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/fragment-params.ddn)

## Why use it?

A pipeline of identical stages is one template, not five copies to keep in sync: rename the stage kind or add a field once and every instance follows — with identities exactly as if you had typed each stage out.

## When it helps

Repeated sub-models (stages, tiers, mirrored pairs), template libraries shared across files, any place a copy-paste block keeps drifting.

## How to read it

- Inspect the template or shared definition before changing one of its uses.

- A template expansion is derived content; edit the defining source or the permitted instance settings.

- References preserve identity independently of displayed labels.

## What you need

- The reusable definition or template

- Its parameter contract

- The intended instances

## Things to check

- Do not assume prototype fragment punctuation remains valid in the new dialect.

- Avoid accidental duplicate declarations when an appearance can reuse existing content.

**Scope of this diagram**

Only the adopted template and reference rules apply; parsing declarations does not execute arbitrary programs.

## Work with the converted example

- Open the viewer and select `main`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/fragment-params.html). Current contract: `ddn-next-1`, utility API 1.0.

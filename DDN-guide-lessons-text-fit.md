![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Text fit — wrapping, bounds and visible overflow

Text layout balances readable type with available geometry. Table cells wrap on screen while each data row remains one physical source line.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ftext-fit.ddn&view=fitted&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ftext-fit.ddn&view=fitted&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ftext-fit.ddn&view=fitted&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/text-fit.ddn)

## Why use it?

Hand-tuning box sizes against text that keeps changing is the chore text_fit removes — with bounds and diagnostics so adaptation stays honest instead of silently clipping.

## When it helps

Long labels, generated text, multilingual content — anywhere text length is not under the author's full control.

## How to read it

- Inspect the complete label and the space available to it.

- Table columns may specify minimum width in default-font characters and maximum wrapped lines.

- Ellipsis marks clipped text; an unfit table uses the shaded-square indicator.

## What you need

- The actual text

- Default font and size

- Width and line constraints

## Things to check

- Do not use physical multiline source rows to force table wrapping.

- A readable preview at one zoom does not establish legibility in a smaller exported page.

**Scope of this diagram**

Text measurement and target output affect geometry. Semantic identity and relationships remain distinct from wrapping.

## Work with the converted example

- Open the viewer and select `fitted`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Residual-overflow variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Ftext-fit.ddn&view=overflow&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/text-fit.html). Current contract: `ddn-next-1`, utility API 1.0.

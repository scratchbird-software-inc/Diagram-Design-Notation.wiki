Appearance gallery

# Paper, shadows and stationery.

Keep the diagram editable. Choose the paper, shape the shadow, and colour each attachment independently.

Open an example in the designer, select an item and choose **Paper & attachments**. Paper appearance is independent of the item’s meaning and review status. Pins here are visual attachments; they do not cast votes or certify a design.

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Board&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Board&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Board&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/paper.ddn)

## A live design board

## Four shadow silhouettes

Offset, centre raised, lower corners raised and one corner raised. Shadow shape changes without changing the diagram outline.

[![Four shadow silhouettes](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/paper/shadows.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Shadows&mode=view)

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Shadows&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Shadows&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Shadows&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/paper.ddn)

## Notes and layered pads

Plain surfaces, sticky notes and layered note pads retain editable text, connections and source identity.

[![Notes and layered pads](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/paper/papers.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Papers&mode=view)

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Papers&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Papers&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Papers&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/paper.ddn)

## Pins, clips and tape

Push-pins, round pins, paper clips, binder clips and tape can be positioned, sized, rotated and recoloured.

[![Pins, clips and tape](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/paper/attachments.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Attachments&mode=view)

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Attachments&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Attachments&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Attachments&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/paper.ddn)

## Independent colours

Set the paper background, each attachment’s colour and the shadow colour separately. Shading follows the selected colour.

[![Independent colours](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/paper/colours.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Colours&mode=view)

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Colours&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Colours&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fpaper.ddn&view=Colours&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/paper.ddn)

## Short notation, optional detail

```
element Idea as note
    with
        paper note
        shadow centre
        background.color "#d7efc7"
        decorations
            item
                kind push-pin
                color "#c63f54"
view Workshop as ddn@1
    use Idea
```

Omit colour, size, position or angle to use their defaults. Paper notes and pads default to pale yellow; explicit file colour overrides CSS, and CSS overrides the standard. Use `shadow none`, `paper plain`, or an empty decorations list to remove an effect. The same appearance can be saved as a scoped default and reused.

Shadow settings include colour, opacity, blur, lift, offset and spread. Attachment positions use `lt ct rt lm cm rm lb cb rb` for left/centre/right and top/middle/bottom. Numeric size and offsets use logical pixels; rotation uses degrees. SVG and PNG exports contain the same local vector effects.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/features/paper.html). Current contract: `ddn-next-1`, utility API 1.0.

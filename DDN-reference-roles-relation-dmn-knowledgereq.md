[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Knowledge requirement

In DMN, the target uses the logic of the source business knowledge model; the dashed open arrow points at the one using it.

`dmn.knowledgereq`

Category relation Core pattern RL23 depends-on Semantic family control ![dmn.knowledgereq base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-dmn-knowledgereq.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as dmn.knowledgereq
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`dmn.drd@1`](DDN-reference-profiles-dmn-drd-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "7 5",
  "start": "none",
  "end": "open",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-dmn-knowledgereq.html). Current contract: `ddn-next-1`, utility API 1.0.

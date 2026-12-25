[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# derives into

The target is data computed or reshaped from the source data; the arrow runs from the original to the result.

`derives`

Category relation Core pattern RL30 derives-from Semantic family lineage ![derives base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-derives.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as derives
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`lineage.dataset@1`](DDN-reference-profiles-lineage-dataset-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#86415D",
  "glyph": "filter",
  "width": 2.5,
  "pattern": "10 4 2 4 2 4",
  "start": "none",
  "end": "filled",
  "text_label": "derives into",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_lineage, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-derives.html). Current contract: `ddn-next-1`, utility API 1.0.

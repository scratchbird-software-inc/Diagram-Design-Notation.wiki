[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# compatible with

The source version works with the target version under a named compatibility rule, though they are not the same.

`compat`

Category relation Core pattern RL87 compatible-with Semantic family mapping ![compat base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-compat.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as compat
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#285EA8",
  "glyph": "equal",
  "width": 2,
  "pattern": "9 4 2 4",
  "start": "none",
  "end": "open",
  "text_label": "compatible with",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-compat.html). Current contract: `ddn-next-1`, utility API 1.0.

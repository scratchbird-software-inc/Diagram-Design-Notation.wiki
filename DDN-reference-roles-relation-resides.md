[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# must reside within

The source resource is allowed to be stored only inside the target area, such as a country; this is a rule, not where it is now.

`resides`

Category relation Core pattern RL19 maps-to Semantic family governance ![resides base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-resides.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as resides
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#526525",
  "glyph": "pin",
  "width": 2,
  "pattern": "2 4 2 9",
  "start": "none",
  "end": "open",
  "text_label": "must reside within",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-resides.html). Current contract: `ddn-next-1`, utility API 1.0.

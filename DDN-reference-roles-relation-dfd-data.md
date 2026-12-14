[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Data transfer

Data moves from the source to the target; the label says what data it is.

`dfd.data`

Category relation Core pattern RL25 flows-to Semantic family flow ![dfd.data base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-dfd-data.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as dfd.data
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`dfd.gane_sarson@1`](DDN-reference-profiles-dfd-gane-sarson-1) [`dfd.yourdon@1`](DDN-reference-profiles-dfd-yourdon-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#006D77",
  "glyph": "link",
  "width": 3.6,
  "pattern": "",
  "start": "none",
  "end": "filled",
  "text_label": "transfers data to",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-dfd-data.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Wire

In a function block diagram, carries a value from the source's output to the target's input; the arrowhead points at the input.

`fbd.wire`

Category relation Core pattern RL34 connects Semantic family flow ![fbd.wire base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-fbd-wire.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as fbd.wire
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`fbd.basic@1`](DDN-reference-profiles-fbd-basic-1) [`ladder.basic@1`](DDN-reference-profiles-ladder-basic-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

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

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-fbd-wire.html). Current contract: `ddn-next-1`, utility API 1.0.

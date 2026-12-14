[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Annotates

Attaches the source note to the target symbol it explains; drawn as a plain line with no arrowheads.

`flow.annotation`

Category relation Core pattern RL52 annotates Semantic family annotation ![flow.annotation base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-flow-annotation.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as flow.annotation
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`flow.documented@2`](DDN-reference-profiles-flow-documented-2) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#64748B",
  "glyph": "link",
  "width": 1.5,
  "pattern": "",
  "start": "none",
  "end": "none",
  "text_label": "annotates",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_continuation, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-flow-annotation.html). Current contract: `ddn-next-1`, utility API 1.0.

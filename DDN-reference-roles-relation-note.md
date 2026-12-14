[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# annotates

A note at the source explains or comments on the target element; it changes nothing about the target.

`note`

Category relation Core pattern RL52 annotates Semantic family annotation ![note base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-note.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as note
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#64748B",
  "glyph": "note",
  "width": 1.5,
  "pattern": "1 5",
  "start": "none",
  "end": "none",
  "text_label": "annotates",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-note.html). Current contract: `ddn-next-1`, utility API 1.0.

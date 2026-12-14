[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# serves / relates to

In ArchiMate, the source serves the target or is otherwise related to it; the open arrowhead points at the element being served.

`archi.rel`

Category relation Core pattern RL17 associated Semantic family structural ![archi.rel base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-archi-rel.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as archi.rel
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`archimate.basic@1`](DDN-reference-profiles-archimate-basic-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#334155",
  "glyph": "link",
  "width": 2,
  "pattern": "",
  "start": "none",
  "end": "open",
  "text_label": "associated with",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-archi-rel.html). Current contract: `ddn-next-1`, utility API 1.0.

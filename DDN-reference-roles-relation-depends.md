[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# depends on

The source needs the target to exist or work first; if the target changes or breaks, the source may be affected.

`depends`

Category relation Core pattern RL23 depends-on Semantic family dependency ![depends base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-depends.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as depends
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`timeline.basic@1`](DDN-reference-profiles-timeline-basic-1) [`timeline.gantt@1`](DDN-reference-profiles-timeline-gantt-1)

Standard presentation values

```
{
  "colour": "#596579",
  "glyph": "link",
  "width": 2,
  "pattern": "2 6",
  "start": "none",
  "end": "open",
  "text_label": "depends on",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-depends.html). Current contract: `ddn-next-1`, utility API 1.0.

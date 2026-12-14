[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# «subset»

In ORM, everything found in the source must also be found in the target; the arrow points at the larger set.

`orm.subset`

Category relation Core pattern RL92 subset-of Semantic family structural ![orm.subset base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-orm-subset.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as orm.subset
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`orm.basic@1`](DDN-reference-profiles-orm-basic-1)

Standard presentation values

```
{
  "colour": "#334155",
  "glyph": "link",
  "width": 2,
  "pattern": "5 4",
  "start": "none",
  "end": "open",
  "text_label": "associated with",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-orm-subset.html). Current contract: `ddn-next-1`, utility API 1.0.

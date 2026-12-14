[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# partner of

In a family tree, the two people are partners, such as a married couple, or the person belongs to that partnership's join point.

`family.partner_of`

Category relation Core pattern RL90 partner-of Semantic family structural ![family.partner_of base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-family-partner-of.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as family.partner_of
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`family.tree@1`](DDN-reference-profiles-family-tree-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#334155",
  "glyph": "link",
  "width": 2,
  "pattern": "",
  "start": "none",
  "end": "none",
  "text_label": "associated with",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-family-partner-of.html). Current contract: `ddn-next-1`, utility API 1.0.

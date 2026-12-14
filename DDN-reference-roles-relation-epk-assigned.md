[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Assigned to

In an EPC, the source org unit or role is responsible for carrying out the target function.

`epk.assigned`

Category relation Core pattern RL58 assigned-to Semantic family structural ![epk.assigned base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-epk-assigned.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as epk.assigned
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`epc.complete@1`](DDN-reference-profiles-epc-complete-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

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

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-epk-assigned.html). Current contract: `ddn-next-1`, utility API 1.0.

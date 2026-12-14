[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# has input

In a fault tree, the target event or gate is one of the inputs that the source gate combines.

`tree.input`

Category relation Core pattern RL68 uses-input Semantic family control ![tree.input base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-tree-input.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as tree.input
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`event.tree@1`](DDN-reference-profiles-event-tree-1) [`fault.tree@1`](DDN-reference-profiles-fault-tree-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "10 6",
  "start": "none",
  "end": "none",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-tree-input.html). Current contract: `ddn-next-1`, utility API 1.0.

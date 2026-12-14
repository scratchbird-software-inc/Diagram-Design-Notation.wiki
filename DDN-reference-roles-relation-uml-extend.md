[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# «extend»

In a use-case diagram, the source use case adds optional behaviour to the target use case, only when a stated condition holds.

`uml.extend`

Category relation Core pattern RL16 references Semantic family dependency ![uml.extend base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-extend.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.extend
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sysml.usecase@1`](DDN-reference-profiles-sysml-usecase-1) [`uml.usecase@1`](DDN-reference-profiles-uml-usecase-1) [`uml.usecase@2`](DDN-reference-profiles-uml-usecase-2) [`uml.usecase@3`](DDN-reference-profiles-uml-usecase-3)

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

`x_assignment, x_diagram, x_record, x_usecase`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-extend.html). Current contract: `ddn-next-1`, utility API 1.0.

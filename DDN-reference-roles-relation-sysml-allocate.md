[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# «allocate»

In SysML, the source, such as a function or software, is assigned to be carried out by the target, such as hardware.

`sysml.allocate`

Category relation Core pattern RL58 assigned-to Semantic family dependency ![sysml.allocate base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-sysml-allocate.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as sysml.allocate
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sysml.bdd@1`](DDN-reference-profiles-sysml-bdd-1) [`sysml.bdd@2`](DDN-reference-profiles-sysml-bdd-2) [`sysml.ibd@1`](DDN-reference-profiles-sysml-ibd-1) [`sysml.ibd@2`](DDN-reference-profiles-sysml-ibd-2) [`sysml.parametric@1`](DDN-reference-profiles-sysml-parametric-1) [`sysml.parametric@2`](DDN-reference-profiles-sysml-parametric-2) [`sysml.requirements@1`](DDN-reference-profiles-sysml-requirements-1)

Standard presentation values

```
{
  "colour": "#596579",
  "glyph": "link",
  "width": 2,
  "pattern": "7 5",
  "start": "none",
  "end": "open",
  "text_label": "depends on",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_evidence, x_flow, x_record, x_requirement`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-sysml-allocate.html). Current contract: `ddn-next-1`, utility API 1.0.

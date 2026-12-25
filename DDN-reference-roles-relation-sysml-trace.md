[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# «trace»

In SysML, a loose link saying the source is connected to the target, without claiming any stronger relation.

`sysml.trace`

Category relation Core pattern RL16 references Semantic family dependency ![sysml.trace base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-sysml-trace.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as sysml.trace
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`adr.log@1`](DDN-reference-profiles-adr-log-1) [`cte.map@1`](DDN-reference-profiles-cte-map-1) [`dd.diamond@1`](DDN-reference-profiles-dd-diamond-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`irel.diagram@1`](DDN-reference-profiles-irel-diagram-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`ooo.record@1`](DDN-reference-profiles-ooo-record-1) [`qplan.sheet@1`](DDN-reference-profiles-qplan-sheet-1) [`smap.map@1`](DDN-reference-profiles-smap-map-1) [`sysml.bdd@2`](DDN-reference-profiles-sysml-bdd-2) [`sysml.ibd@2`](DDN-reference-profiles-sysml-ibd-2) [`sysml.parametric@2`](DDN-reference-profiles-sysml-parametric-2) [`sysml.requirements@1`](DDN-reference-profiles-sysml-requirements-1)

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

`x_assignment, x_cte, x_dd, x_diagram, x_evidence, x_flow, x_irel, x_record, x_requirement, x_smap`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-sysml-trace.html). Current contract: `ddn-next-1`, utility API 1.0.

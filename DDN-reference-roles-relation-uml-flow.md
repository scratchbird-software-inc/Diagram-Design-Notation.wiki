[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Activity edge

In a UML activity or BPMN process, control passes from the source step to the target step once the source finishes.

`uml.flow`

Category relation Core pattern RL25 flows-to Semantic family control ![uml.flow base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-flow.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.flow
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`bpmn.basic@1`](DDN-reference-profiles-bpmn-basic-1) [`bpmn.choreography@1`](DDN-reference-profiles-bpmn-choreography-1) [`bpmn.process@1`](DDN-reference-profiles-bpmn-process-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sysml.activity@1`](DDN-reference-profiles-sysml-activity-1) [`uaf.operational@1`](DDN-reference-profiles-uaf-operational-1) [`uml.activity@1`](DDN-reference-profiles-uml-activity-1) [`uml.activity@2`](DDN-reference-profiles-uml-activity-2) [`uml.interaction_overview@1`](DDN-reference-profiles-uml-interaction-overview-1) [`uml.interaction_overview@2`](DDN-reference-profiles-uml-interaction-overview-2)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "10 6",
  "start": "none",
  "end": "filled",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_exception, x_flow, x_interrupt, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-flow.html). Current contract: `ddn-next-1`, utility API 1.0.

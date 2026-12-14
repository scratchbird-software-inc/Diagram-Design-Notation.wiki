[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Control passes to

Control passes from the source step to the target step once the source is done; the filled arrowhead points at the next step.

`flow.next`

Category relation Core pattern RL25 flows-to Semantic family control ![flow.next base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-flow-next.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as flow.next
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`bpmn.basic@1`](DDN-reference-profiles-bpmn-basic-1) [`bpmn.choreography@1`](DDN-reference-profiles-bpmn-choreography-1) [`bpmn.process@1`](DDN-reference-profiles-bpmn-process-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`flow.basic@1`](DDN-reference-profiles-flow-basic-1) [`flow.documented@2`](DDN-reference-profiles-flow-documented-2) [`flow.iso5807@1`](DDN-reference-profiles-flow-iso5807-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.crud@1`](DDN-reference-profiles-matrix-crud-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.raci@1`](DDN-reference-profiles-matrix-raci-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`table.records@1`](DDN-reference-profiles-table-records-1) [`timeline.basic@1`](DDN-reference-profiles-timeline-basic-1) [`timeline.gantt@1`](DDN-reference-profiles-timeline-gantt-1) [`uml.interaction_overview@1`](DDN-reference-profiles-uml-interaction-overview-1) [`uml.interaction_overview@2`](DDN-reference-profiles-uml-interaction-overview-2)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "",
  "start": "none",
  "end": "filled",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_continuation, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-flow-next.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Control passes to

Recorded core meaning: Source event, activity or condition to activated activity.

`flow.next`

Category relation Core binding RL25 Semantic family control ![flow.next base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-flow-next.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as flow.next
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Available in these profiles

[`bpmn.basic@1`](DDN-reference-profiles-bpmn-basic-1) [`bpmn.choreography@1`](DDN-reference-profiles-bpmn-choreography-1) [`bpmn.process@1`](DDN-reference-profiles-bpmn-process-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`flow.basic@1`](DDN-reference-profiles-flow-basic-1) [`flow.documented@2`](DDN-reference-profiles-flow-documented-2) [`flow.iso5807@1`](DDN-reference-profiles-flow-iso5807-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.crud@1`](DDN-reference-profiles-matrix-crud-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.raci@1`](DDN-reference-profiles-matrix-raci-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`table.records@1`](DDN-reference-profiles-table-records-1) [`timeline.basic@1`](DDN-reference-profiles-timeline-basic-1) [`uml.interaction_overview@1`](DDN-reference-profiles-uml-interaction-overview-1) [`uml.interaction_overview@2`](DDN-reference-profiles-uml-interaction-overview-2)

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

`x_affinity, x_assignment, x_association_class, x_boundary, x_chen, x_compatibility, x_constraint, x_continuation, x_custody, x_detail_steps, x_diagram, x_endlabels, x_erp, x_evidence, x_exception, x_flow, x_fragment, x_genset, x_interrupt, x_link, x_message, x_nary, x_petri, x_protocol, x_reconciliation, x_record, x_report, x_requirement, x_return, x_rule, x_sdl, x_story, x_transition, x_tunnel, x_ui, x_usecase, x_workflow`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-flow-next.html). Current contract: `ddn-next-1`, utility API 1.0.

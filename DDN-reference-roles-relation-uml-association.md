[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Association

Recorded core meaning: Concept or structure to related concept or structure; no enforcement implied.

`uml.association`

Category relation Core binding RL17 Semantic family structural ![uml.association base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-association.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.association
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Available in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`uml.object@1`](DDN-reference-profiles-uml-object-1) [`uml.object@2`](DDN-reference-profiles-uml-object-2) [`uml.structure@1`](DDN-reference-profiles-uml-structure-1) [`uml.structure@2`](DDN-reference-profiles-uml-structure-2)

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

`x_affinity, x_assignment, x_association_class, x_boundary, x_chen, x_compatibility, x_constraint, x_continuation, x_custody, x_detail_steps, x_diagram, x_endlabels, x_erp, x_evidence, x_exception, x_flow, x_fragment, x_genset, x_interrupt, x_link, x_message, x_nary, x_petri, x_protocol, x_reconciliation, x_record, x_report, x_requirement, x_return, x_rule, x_sdl, x_story, x_transition, x_tunnel, x_ui, x_usecase, x_workflow`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-association.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Generalization

The source is a more specific kind of the target and inherits everything the target has; the hollow triangle points at the general one.

`uml.generalization`

Category relation Core pattern RL13 specializes Semantic family structural ![uml.generalization base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-generalization.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.generalization
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`soaml.services@1`](DDN-reference-profiles-soaml-services-1) [`sysml.bdd@1`](DDN-reference-profiles-sysml-bdd-1) [`sysml.bdd@2`](DDN-reference-profiles-sysml-bdd-2) [`sysml.ibd@1`](DDN-reference-profiles-sysml-ibd-1) [`sysml.ibd@2`](DDN-reference-profiles-sysml-ibd-2) [`sysml.parametric@1`](DDN-reference-profiles-sysml-parametric-1) [`sysml.parametric@2`](DDN-reference-profiles-sysml-parametric-2) [`sysml.requirements@1`](DDN-reference-profiles-sysml-requirements-1) [`sysml.usecase@1`](DDN-reference-profiles-sysml-usecase-1) [`uml.composite@1`](DDN-reference-profiles-uml-composite-1) [`uml.profile@1`](DDN-reference-profiles-uml-profile-1) [`uml.structure@1`](DDN-reference-profiles-uml-structure-1) [`uml.structure@2`](DDN-reference-profiles-uml-structure-2) [`uml.usecase@1`](DDN-reference-profiles-uml-usecase-1) [`uml.usecase@2`](DDN-reference-profiles-uml-usecase-2) [`uml.usecase@3`](DDN-reference-profiles-uml-usecase-3)

Standard presentation values

```
{
  "colour": "#334155",
  "glyph": "link",
  "width": 2,
  "pattern": "",
  "start": "none",
  "end": "triangle",
  "text_label": "associated with",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_association_class, x_compatibility, x_diagram, x_endlabels, x_evidence, x_flow, x_genset, x_nary, x_record, x_requirement, x_usecase`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-generalization.html). Current contract: `ddn-next-1`, utility API 1.0.

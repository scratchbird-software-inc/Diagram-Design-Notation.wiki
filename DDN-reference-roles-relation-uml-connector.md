[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Connector

In a UML composite structure diagram, two parts inside a larger thing are wired together so they can communicate.

`uml.connector`

Category relation Core pattern RL34 connects Semantic family structural ![uml.connector base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-connector.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.connector
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`soaml.services@1`](DDN-reference-profiles-soaml-services-1) [`uml.composite@1`](DDN-reference-profiles-uml-composite-1)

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

`x_assignment, x_compatibility, x_diagram, x_endlabels, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-connector.html). Current contract: `ddn-next-1`, utility API 1.0.

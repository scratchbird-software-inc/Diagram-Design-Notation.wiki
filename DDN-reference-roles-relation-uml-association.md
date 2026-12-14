[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Association

In UML, instances of the two classes are linked to each other; end labels can name roles and say how many.

`uml.association`

Category relation Core pattern RL17 associated Semantic family structural ![uml.association base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-association.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.association
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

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

`x_assignment, x_association_class, x_diagram, x_endlabels, x_genset, x_nary, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-association.html). Current contract: `ddn-next-1`, utility API 1.0.

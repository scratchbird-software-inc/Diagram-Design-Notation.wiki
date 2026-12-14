[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# «access»

In UML, the source package uses the target's names privately, without passing them on to packages that import the source.

`uml.access`

Category relation Core pattern RL16 references Semantic family dependency ![uml.access base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-access.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.access
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sysml.package@1`](DDN-reference-profiles-sysml-package-1) [`uml.profile@1`](DDN-reference-profiles-uml-profile-1) [`uml.structure@1`](DDN-reference-profiles-uml-structure-1) [`uml.structure@2`](DDN-reference-profiles-uml-structure-2)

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

`x_assignment, x_association_class, x_diagram, x_endlabels, x_genset, x_nary, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-access.html). Current contract: `ddn-next-1`, utility API 1.0.

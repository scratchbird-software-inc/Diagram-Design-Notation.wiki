[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# «capabilityDependency»

In UAF, the source capability needs the target capability to be in place; the arrow points at the one depended on.

`uaf.capabilitydependency`

Category relation Core pattern RL23 depends-on Semantic family dependency ![uaf.capabilitydependency base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uaf-capabilitydependency.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uaf.capabilitydependency
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`uaf.actualresources@1`](DDN-reference-profiles-uaf-actualresources-1) [`uaf.dictionary@1`](DDN-reference-profiles-uaf-dictionary-1) [`uaf.operational@1`](DDN-reference-profiles-uaf-operational-1) [`uaf.personnel@1`](DDN-reference-profiles-uaf-personnel-1) [`uaf.projects@1`](DDN-reference-profiles-uaf-projects-1) [`uaf.resources@1`](DDN-reference-profiles-uaf-resources-1) [`uaf.security@1`](DDN-reference-profiles-uaf-security-1) [`uaf.services@1`](DDN-reference-profiles-uaf-services-1) [`uaf.standards@1`](DDN-reference-profiles-uaf-standards-1) [`uaf.strategic@1`](DDN-reference-profiles-uaf-strategic-1) [`uaf.summary@1`](DDN-reference-profiles-uaf-summary-1) [`uaf.systems@1`](DDN-reference-profiles-uaf-systems-1)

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

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uaf-capabilitydependency.html). Current contract: `ddn-next-1`, utility API 1.0.

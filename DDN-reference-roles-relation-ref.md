[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# references

The source points to the target by name or key, like a field that holds another record's ID, without owning or calling it.

`ref`

Category relation Core pattern RL16 references Semantic family structural ![ref base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-ref.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as ref
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`chebotko.conceptual@1`](DDN-reference-profiles-chebotko-conceptual-1) [`chebotko.logical@1`](DDN-reference-profiles-chebotko-logical-1) [`chen.basic@1`](DDN-reference-profiles-chen-basic-1) [`chen.binary@2`](DDN-reference-profiles-chen-binary-2) [`chen.nary@3`](DDN-reference-profiles-chen-nary-3) [`concept.map@1`](DDN-reference-profiles-concept-map-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`dimensional.star@1`](DDN-reference-profiles-dimensional-star-1) [`erd.crowfoot@1`](DDN-reference-profiles-erd-crowfoot-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#334155",
  "glyph": "link",
  "width": 2,
  "pattern": "",
  "start": "none",
  "end": "none",
  "text_label": "references",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_chen, x_diagram, x_nary, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-ref.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Call

In an IDEF0 model, the source box's work is carried out by the target function, which is described in detail elsewhere.

`idef0.call`

Category relation Core pattern RL31 invokes Semantic family flow ![idef0.call base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-idef0-call.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as idef0.call
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`idef0.basic@1`](DDN-reference-profiles-idef0-basic-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#006D77",
  "glyph": "link",
  "width": 3.6,
  "pattern": "7 5",
  "start": "none",
  "end": "open",
  "text_label": "transfers data to",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record, x_tunnel`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-idef0-call.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Sentry on-part

In a CMMN case diagram, the source event or case-file change is what the target sentry is waiting for before it lets work start or finish.

`cmmn.sentryref`

Category relation Core pattern RL36 triggered-by Semantic family control ![cmmn.sentryref base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-cmmn-sentryref.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as cmmn.sentryref
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`cmmn.complete@1`](DDN-reference-profiles-cmmn-complete-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "10 6",
  "start": "none",
  "end": "none",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-cmmn-sentryref.html). Current contract: `ddn-next-1`, utility API 1.0.

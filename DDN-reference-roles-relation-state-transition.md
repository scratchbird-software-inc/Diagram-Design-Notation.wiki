[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Event transition

In a state machine, the source state changes to the target when the labelled event happens and any guard condition holds.

`state.transition`

Category relation Core pattern RL35 transitions Semantic family control ![state.transition base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-state-transition.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as state.transition
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sdl.process@1`](DDN-reference-profiles-sdl-process-1) [`state.composite@1`](DDN-reference-profiles-state-composite-1) [`state.flat@1`](DDN-reference-profiles-state-flat-1) [`sysml.statemachine@1`](DDN-reference-profiles-sysml-statemachine-1) [`uml.statemachine@1`](DDN-reference-profiles-uml-statemachine-1)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "10 6",
  "start": "none",
  "end": "filled",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record, x_sdl, x_transition`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-state-transition.html). Current contract: `ddn-next-1`, utility API 1.0.

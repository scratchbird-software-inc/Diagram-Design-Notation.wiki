[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Channel

In SDL, a path that carries the listed signals from the source block or agent to the target; the open arrowhead shows which way.

`sdl.channel`

Category relation Core pattern RL25 flows-to Semantic family control ![sdl.channel base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-sdl-channel.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as sdl.channel
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sdl.basic@1`](DDN-reference-profiles-sdl-basic-1)

Standard presentation values

```
{
  "colour": "#8A5200",
  "glyph": "link",
  "width": 2,
  "pattern": "10 6",
  "start": "none",
  "end": "open",
  "text_label": "triggers",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record, x_sdl`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-sdl-channel.html). Current contract: `ddn-next-1`, utility API 1.0.

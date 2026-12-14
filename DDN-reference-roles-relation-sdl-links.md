[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Links

In SDL, ties the source signal or signal set to the target block or agent that uses it; drawn as a plain line without arrowheads.

`sdl.links`

Category relation Core pattern RL16 references Semantic family flow ![sdl.links base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-sdl-links.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as sdl.links
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`sdl.basic@1`](DDN-reference-profiles-sdl-basic-1)

Standard presentation values

```
{
  "colour": "#006D77",
  "glyph": "link",
  "width": 3.6,
  "pattern": "",
  "start": "none",
  "end": "none",
  "text_label": "transfers data to",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record, x_sdl`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-sdl-links.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Leads to

In Event Modeling, the source leads to the target next on the timeline, such as a command recording an event.

`em.flow`

Category relation Core pattern RL25 flows-to Semantic family dependency ![em.flow base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-em-flow.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as em.flow
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1) [`event.model@1`](DDN-reference-profiles-event-model-1)

Standard presentation values

```
{
  "colour": "#596579",
  "glyph": "link",
  "width": 1.5,
  "pattern": "",
  "start": "none",
  "end": "open",
  "text_label": "then",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-em-flow.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Calls

An agent calls a tool, model or memory and gets a result back.

`agent.call`

Category relation Core pattern RL31 invokes Semantic family dependency ![agent.call base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-agent-call.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as agent.call
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`agent.flow@1`](DDN-reference-profiles-agent-flow-1) [`ddn@1`](DDN-reference-profiles-ddn-1)

Standard presentation values

```
{
  "colour": "#596579",
  "glyph": "link",
  "width": 1.5,
  "pattern": "5 4",
  "start": "open",
  "end": "open",
  "text_label": "calls",
  "token_required_when_ambiguous": true
}
```

Registered metadata fields

`x_assignment, x_diagram, x_record`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-agent-call.html). Current contract: `ddn-next-1`, utility API 1.0.

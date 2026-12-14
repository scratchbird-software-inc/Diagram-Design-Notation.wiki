[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# Message

In a UML sequence or communication diagram, the source sends a message or call to the target.

`uml.message`

Category relation Core pattern RL25 flows-to Semantic family control ![uml.message base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-uml-message.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as uml.message
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`c4.dynamic@1`](DDN-reference-profiles-c4-dynamic-1) [`ddn@1`](DDN-reference-profiles-ddn-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`msc.basic@1`](DDN-reference-profiles-msc-basic-1) [`sysml.sequence@1`](DDN-reference-profiles-sysml-sequence-1) [`uml.communication@1`](DDN-reference-profiles-uml-communication-1) [`uml.communication@2`](DDN-reference-profiles-uml-communication-2) [`uml.sequence@1`](DDN-reference-profiles-uml-sequence-1) [`uml.sequence@2`](DDN-reference-profiles-uml-sequence-2) [`uml.timing@1`](DDN-reference-profiles-uml-timing-1) [`uml.timing@2`](DDN-reference-profiles-uml-timing-2)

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

`x_assignment, x_diagram, x_fragment, x_message, x_record, x_return`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-uml-message.html). Current contract: `ddn-next-1`, utility API 1.0.

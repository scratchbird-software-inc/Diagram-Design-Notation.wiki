[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Relation role

# deployed on

In UML deployment diagrams, the source software or artifact runs on the target node, device or runtime environment.

`deployed_on`

Category relation Core pattern RL60 deployed-on Semantic family deployment ![deployed_on base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/relation-deployed-on.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Connect with this role

```
connect Source to Target as deployed_on
```

Source and Target must already exist and satisfy the selected profile’s endpoint contract. Use the relation’s qualifiers for explicit semantic details.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1)

Standard presentation values

```
{
  "colour": "#596579",
  "glyph": "link",
  "width": 2,
  "pattern": "7 5",
  "start": "none",
  "end": "open",
  "text_label": "deployed on",
  "token_required_when_ambiguous": true
}
```

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/relation-deployed-on.html). Current contract: `ddn-next-1`, utility API 1.0.

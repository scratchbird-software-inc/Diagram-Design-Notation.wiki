[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Element role

# Tool

A tool or function an agent can call.

`agent.tool`

Category element Core pattern EL16 Resource Semantic family concept ![agent.tool base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/agent-tool.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Declare this role

```
element Example as agent.tool
```

Place the definition in a view whose profile permits this role. Reuse a shared definition with `use Example`.

## Drawn in these profiles

[`agent.flow@1`](DDN-reference-profiles-agent-flow-1)

## Also accepted as context or data in

These profiles can link to this role or read it as a data source, but do not draw it as one of their own symbols.

[`ddn@1`](DDN-reference-profiles-ddn-1)

Standard presentation values

```
{
  "colour": "#7C2D12",
  "fill": "#FFF7ED",
  "shape": "profile",
  "glyph": "object",
  "silhouette": "component",
  "fallback": "application",
  "text_label": "Tool",
  "token_required_when_ambiguous": true,
  "defaults": {},
  "composition_defaults": {
    "sections": [
      "name",
      "type",
      "table",
      "notes"
    ],
    "order": [
      "table",
      "notes"
    ],
    "note_height": 180,
    "note_wrap": "auto"
  }
}
```

Registered metadata fields

`x_c4tag, x_category, x_diagram, x_icon, x_record, x_requirement, x_sets`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/agent-tool.html). Current contract: `ddn-next-1`, utility API 1.0.

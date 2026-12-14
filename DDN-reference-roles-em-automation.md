[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Element role

# Automation

A process that reacts to a read model and issues commands.

`em.automation`

Category element Core pattern EL16 Resource Semantic family activity ![em.automation base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/em-automation.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Declare this role

```
element Example as em.automation
```

Place the definition in a view whose profile permits this role. Reuse a shared definition with `use Example`.

## Drawn in these profiles

[`event.model@1`](DDN-reference-profiles-event-model-1)

## Also accepted as context or data in

These profiles can link to this role or read it as a data source, but do not draw it as one of their own symbols.

[`ddn@1`](DDN-reference-profiles-ddn-1)

Standard presentation values

```
{
  "colour": "#4B5563",
  "fill": "#F3F4F6",
  "shape": "profile",
  "glyph": "object",
  "silhouette": "round",
  "fallback": "application",
  "text_label": "Automation",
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

`x_c4tag, x_category, x_diagram, x_em, x_icon, x_record, x_requirement, x_sets`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/em-automation.html). Current contract: `ddn-next-1`, utility API 1.0.

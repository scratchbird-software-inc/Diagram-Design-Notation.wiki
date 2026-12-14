[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Element role

# Screen

A screen or other interface a person uses (a wireframe).

`em.screen`

Category element Core pattern EL16 Resource Semantic family activity ![em.screen base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/em-screen.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Declare this role

```
element Example as em.screen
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
  "colour": "#475569",
  "fill": "#FFFFFF",
  "shape": "profile",
  "glyph": "object",
  "silhouette": "rect",
  "fallback": "application",
  "text_label": "Screen",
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

`x_c4tag, x_category, x_diagram, x_duration, x_em, x_icon, x_record, x_requirement, x_sets, x_timeconstraint`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/em-screen.html). Current contract: `ddn-next-1`, utility API 1.0.

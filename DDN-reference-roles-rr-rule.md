[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Element role

# Grammar rule

In a railroad diagram, one named grammar rule, drawn as a track you follow to see which words and symbols may come in which order.

`rr.rule`

Category element Core pattern EL17 Activity Semantic family activity ![rr.rule base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/rr-rule.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Declare this role

```
element Example as rr.rule
```

Place the definition in a view whose profile permits this role. Reuse a shared definition with `use Example`.

## Drawn in these profiles

[`railroad.syntax@1`](DDN-reference-profiles-railroad-syntax-1)

## Also accepted as context or data in

These profiles can link to this role or read it as a data source, but do not draw it as one of their own symbols.

[`ddn@1`](DDN-reference-profiles-ddn-1)

Standard presentation values

```
{
  "colour": "#334155",
  "fill": "#FFFFFF",
  "shape": "profile",
  "glyph": "object",
  "silhouette": "rect",
  "fallback": "activity",
  "text_label": "Rule",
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

`x_activity, x_bands, x_category, x_continuation, x_diagram, x_event, x_gateway, x_icon, x_io, x_partition, x_record, x_requirement, x_sets, x_subdiagram, x_use`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/rr-rule.html). Current contract: `ddn-next-1`, utility API 1.0.

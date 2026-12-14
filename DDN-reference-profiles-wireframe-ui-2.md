[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# wireframe.ui@2

Low-fidelity wireframe stencil of twelve plain controls: frame, label, input, button, checkbox, radio, dropdown, list, grid, tabs, image and image region; nesting via scoped frames; neutral grey palette. Drawn content only: labels, placeholders, options, checked state, grid column headers with type hints, and regions marked on images.

graph projection Low-fidelity UI wireframe

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-wireframe-ui-2)

## Primary palette

[`ui.button`](DDN-reference-roles-ui-button) [`ui.checkbox`](DDN-reference-roles-ui-checkbox) [`ui.dropdown`](DDN-reference-roles-ui-dropdown) [`ui.frame`](DDN-reference-roles-ui-frame) [`ui.grid`](DDN-reference-roles-ui-grid) [`ui.image`](DDN-reference-roles-ui-image) [`ui.input`](DDN-reference-roles-ui-input) [`ui.label`](DDN-reference-roles-ui-label) [`ui.list`](DDN-reference-roles-ui-list) [`ui.radio`](DDN-reference-roles-ui-radio) [`ui.region`](DDN-reference-roles-ui-region) [`ui.tabs`](DDN-reference-roles-ui-tabs)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | ui.button, ui.checkbox, ui.dropdown, ui.frame, ui.grid, ui.image, ui.input, ui.label, ui.list, ui.radio, ui.region, ui.tabs | ui.button, ui.checkbox, ui.dropdown, ui.frame, ui.grid, ui.image, ui.input, ui.label, ui.list, ui.radio, ui.region, ui.tabs | Allowed |

## Profile verification

- Use the twelve bounded UI roles; controls outside any UI frame produce a warning. An image region belongs to the image that lists it as a member and is not checked against frames.

- Preserve labels, placeholders, options, checked state and column headers exactly as declared; no real widget behaviour, responsive layout, data loading or image fetching is implied.

- A region's bounds are fractions of its image's drawn box: x and y from the top-left corner, width and height as parts of the whole.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "wireframe.ui@2"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create frame and controls; position/resize; edit label, placeholder, options, checked state and grid columns; mark regions on images; connect explicitly labelled annotations.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- responsive behavior

- real widget toolkit export

- pixel-exact mockup fidelity

- image fetching

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/wireframe-ui-2.html). Current contract: `ddn-next-1`, utility API 1.0.

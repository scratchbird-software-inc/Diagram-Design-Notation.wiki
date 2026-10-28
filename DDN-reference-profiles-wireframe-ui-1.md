[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# wireframe.ui@1

Fixed seven-control stencil as plain rect variants; nesting via scoped frames; classic look with neutral grey palette.

graph projection Low-fidelity UI wireframe

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-wireframe-ui-1)

## Primary palette

[`ui.button`](DDN-reference-roles-ui-button) [`ui.checkbox`](DDN-reference-roles-ui-checkbox) [`ui.frame`](DDN-reference-roles-ui-frame) [`ui.image`](DDN-reference-roles-ui-image) [`ui.input`](DDN-reference-roles-ui-input) [`ui.label`](DDN-reference-roles-ui-label) [`ui.list`](DDN-reference-roles-ui-list)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | ui.button, ui.checkbox, ui.frame, ui.image, ui.input, ui.label, ui.list | ui.button, ui.checkbox, ui.frame, ui.image, ui.input, ui.label, ui.list | Allowed |

## Profile verification

- Use the seven bounded UI roles; controls outside any UI frame produce a warning.

- Preserve labels and declared placeholder content; no real widget behavior, responsive layout or image fetching is implied.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "wireframe.ui@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create frame and controls; position/resize; edit label/placeholder; connect explicitly labelled annotations.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- responsive behavior

- real widget toolkit export

- pixel-exact mockup fidelity

- image fetching

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/wireframe-ui-1.html). Current contract: `ddn-next-1`, utility API 1.0.

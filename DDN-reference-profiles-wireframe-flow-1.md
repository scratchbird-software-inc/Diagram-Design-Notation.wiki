[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# wireframe.flow@1

Screen flow (storyboard): screens drawn as wireframe frames with their controls, and navigation arrows from a control, image region or screen to the screen it leads to, labelled with the trigger and action. Screens are placed side by side from left to right, with each screen's controls top to bottom. Nothing is executed.

graph projection Screen flow (storyboard)

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-wireframe-flow-1)

## Primary palette

[`ui.button`](DDN-reference-roles-ui-button) [`ui.checkbox`](DDN-reference-roles-ui-checkbox) [`ui.dropdown`](DDN-reference-roles-ui-dropdown) [`ui.frame`](DDN-reference-roles-ui-frame) [`ui.grid`](DDN-reference-roles-ui-grid) [`ui.image`](DDN-reference-roles-ui-image) [`ui.input`](DDN-reference-roles-ui-input) [`ui.label`](DDN-reference-roles-ui-label) [`ui.list`](DDN-reference-roles-ui-list) [`ui.radio`](DDN-reference-roles-ui-radio) [`ui.region`](DDN-reference-roles-ui-region) [`ui.tabs`](DDN-reference-roles-ui-tabs)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`navigation`](DDN-reference-roles-relation-navigation)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | ui.button, ui.checkbox, ui.dropdown, ui.frame, ui.grid, ui.image, ui.input, ui.label, ui.list, ui.radio, ui.region, ui.tabs | ui.button, ui.checkbox, ui.dropdown, ui.frame, ui.grid, ui.image, ui.input, ui.label, ui.list, ui.radio, ui.region, ui.tabs | Allowed |
| `navigation` | ui.button, ui.checkbox, ui.dropdown, ui.frame, ui.grid, ui.image, ui.input, ui.label, ui.list, ui.radio, ui.region, ui.tabs | ui.frame | Not allowed |

## Profile verification

- Screens are ui.frame elements; each control belongs to the view region scoped to its screen. Controls outside any screen produce a warning; image regions are exempt.

- A navigation arrow runs from a control, an image region (as a member of its image) or a screen to the screen it leads to. Its label is the drawn trigger and action; a url is drawn as plain text and is never a link.

- Screens are placed side by side from left to right and each screen's controls top to bottom (layout direction down within a screen). Nothing is executed and no widget behaviour is implied.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "wireframe.flow@1",
  "layout.algorithm": "layered",
  "layout.direction": "down"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create screens and controls; mark regions on images; connect a control, region or screen to the screen it leads to; set trigger, action and url text.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- responsive behavior

- real widget toolkit export

- pixel-exact mockup fidelity

- image fetching

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/wireframe-flow-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# event.model@1

Event Modeling: a timeline left to right in three bands: screens and automations per actor lane, commands and read models, and events per stream lane. Drawn model only: nothing generates code.

graph projection Event Modeling

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-event-model-1)

## Primary palette

[`em.command`](DDN-reference-roles-em-command) [`em.event`](DDN-reference-roles-em-event) [`em.view`](DDN-reference-roles-em-view) [`em.screen`](DDN-reference-roles-em-screen) [`em.automation`](DDN-reference-roles-em-automation)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`em.flow`](DDN-reference-roles-relation-em-flow)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `em.flow` | em.command, em.event, em.view, em.screen, em.automation | em.command, em.event, em.view, em.screen, em.automation | Not allowed |

## Profile verification

- Three bands, top to bottom: screens (em.screen) and automations (em.automation) in actor lanes; commands (em.command) and read models (em.view); events (em.event) in stream lanes. x_em.lane names the lane (defaults User, Automation, Events). Time runs left to right in source order; an element joins the column of the element that flows into it when its band is free there.

- em.flow arrows follow the method: screen or automation to command, command to event, event to read model, read model to screen or automation; any other pair is error DDN-EM-FLOW. A command without a resulting event (DDN-EM-COMMAND) or a read model fed by no event (DDN-EM-VIEW) gives a warning.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "event.model@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create screens, commands, events and read models along the timeline; set lanes; connect them.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- code or schema generation

- given/when/then scenarios

- slice specifications

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/event-model-1.html). Current contract: `ddn-next-1`, utility API 1.0.

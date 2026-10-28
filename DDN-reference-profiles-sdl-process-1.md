[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sdl.process@1

SDL (ITU-T Z.100) process level: state-machine machinery with SDL process symbols — start, state, input (accept flag, priority/spontaneous/continuous/active markers via x_sdl), output (send flag), decision, task, save, create, timer declarations (sdl.timer) with set/reset nodes; procedure references as subprocess silhouettes.

graph projection SDL process diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sdl-process-1)

## Primary palette

[`sdl.create`](DDN-reference-roles-sdl-create) [`sdl.input`](DDN-reference-roles-sdl-input) [`sdl.output`](DDN-reference-roles-sdl-output) [`sdl.procedure`](DDN-reference-roles-sdl-procedure) [`sdl.reset`](DDN-reference-roles-sdl-reset) [`sdl.save`](DDN-reference-roles-sdl-save) [`sdl.set`](DDN-reference-roles-sdl-set) [`sdl.task`](DDN-reference-roles-sdl-task) [`sdl.timer`](DDN-reference-roles-sdl-timer) [`state.choice`](DDN-reference-roles-state-choice) [`state.final`](DDN-reference-roles-state-final) [`state.initial`](DDN-reference-roles-state-initial) [`state.state`](DDN-reference-roles-state-state)

Additional context roles

[`state.junction`](DDN-reference-roles-state-junction)

## Relationship roles

[`state.transition`](DDN-reference-roles-relation-state-transition)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `state.transition` | sdl.create, sdl.input, sdl.output, sdl.procedure, sdl.reset, sdl.save, sdl.set, sdl.task, state.choice, state.initial, state.junction, state.state | sdl.create, sdl.input, sdl.output, sdl.procedure, sdl.reset, sdl.save, sdl.set, sdl.task, state.choice, state.final, state.junction, state.state | Allowed |

## Profile verification

- Frames define composite regions with at most one initial marker per region.

- Preserve region nesting and transition labels; do not apply the flat trace evaluator to a hierarchical diagram.

- Add shallow/deep history, junction, choice, entry/exit point, fork/join and terminate pseudostates.

- Choice has at least two outgoing, junction has incoming/outgoing, terminate has no outgoing; history and entry/exit need a composite region.

- Entry/exit/do/internal compartments belong to state.state; submachine reference resolves to a different state. Time triggers retain after(...), at(...), when(...) form; guard/effect text is not executable.

- Exactly one start; input/output/task/save/create/set/reset nodes have an outgoing transition.

- Timer references resolve to timer declarations; priority/spontaneous/continuous/active markers are legal only on their permitted owners.

- Preserve SDL input/output/save/procedure silhouettes and the reused state-machine rules without executing the process.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sdl.process@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create composite state and scoped region frames; place states; connect transitions; edit textual annotations.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- SDL interchange formats

- process simulation

- formal ITU conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sdl-process-1.html). Current contract: `ddn-next-1`, utility API 1.0.

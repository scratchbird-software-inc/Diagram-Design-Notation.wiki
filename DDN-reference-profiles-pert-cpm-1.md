[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# pert.cpm@1

Tasks with declared day estimates and finish-before dependencies; computed forward/backward pass; zero-slack critical path accented.

graph projection PERT/CPM critical-path view

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-pert-cpm-1)

## Primary palette

[`analysis.task`](DDN-reference-roles-analysis-task)

## Relationship roles

[`analysis.precedes`](DDN-reference-roles-relation-analysis-precedes)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `analysis.precedes` | analysis.task | analysis.task | Not allowed |

## Profile verification

- Every task supplies a finite nonnegative duration in days; precedence is a DAG.

- Forward pass ES=max predecessor EF, EF=ES+duration; backward pass LF=min successor LS or project duration, LS=LF-duration; slack=LS-ES.

- Critical tasks have zero slack; a critical edge joins critical endpoints with predecessor EF equal to successor ES.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "pert.cpm@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create task, edit duration, connect precedence; inspect computed schedule and critical path; values come from source tasks.

**Bounded analysis**

Deterministic CPM over declared durations; no calendar/resource leveling, probabilistic estimates or execution.

## Outside this profile

- resource leveling

- calendar-aware scheduling

- probabilistic (three-point) estimation

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/pert-cpm-1.html). Current contract: `ddn-next-1`, utility API 1.0.

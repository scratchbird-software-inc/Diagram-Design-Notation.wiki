[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# cmmn.basic@1

Stages as scoped frames of plan items; rounded milestones; entry/exit sentries on stage membership. Profile-level coverage, not CMMN conformance.

graph projection CMMN-style case diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-cmmn-basic-1)

## Primary palette

[`cmmn.milestone`](DDN-reference-roles-cmmn-milestone) [`cmmn.sentry`](DDN-reference-roles-cmmn-sentry) [`cmmn.stage`](DDN-reference-roles-cmmn-stage)

Additional context roles

[`analysis.task`](DDN-reference-roles-analysis-task) [`cmmn.task`](DDN-reference-roles-cmmn-task)

## Relationship roles

[`analysis.precedes`](DDN-reference-roles-relation-analysis-precedes) [`assoc`](DDN-reference-roles-relation-assoc) [`cmmn.dependency`](DDN-reference-roles-relation-cmmn-dependency)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `analysis.precedes` | analysis.task, cmmn.milestone, cmmn.stage, cmmn.task | analysis.task, cmmn.milestone, cmmn.stage, cmmn.task | Not allowed |
| `assoc` | analysis.task, cmmn.milestone, cmmn.sentry, cmmn.stage, cmmn.task | analysis.task, cmmn.milestone, cmmn.sentry, cmmn.stage, cmmn.task | Allowed |
| `cmmn.dependency` | analysis.task, cmmn.milestone, cmmn.sentry, cmmn.stage, cmmn.task | analysis.task, cmmn.milestone, cmmn.sentry, cmmn.stage, cmmn.task | Not allowed |

## Profile verification

- Sentries are placed inside a stage frame and declare entry or exit.

- Keep stage, milestone, sentry and dependency identities separate; no case execution follows from drawing them.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "cmmn.basic@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create stage frame, milestone and sentry; set entry/exit; connect dependencies.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- CMMN XML interchange

- case execution semantics

- discretionary items

- full CMMN conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/cmmn-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

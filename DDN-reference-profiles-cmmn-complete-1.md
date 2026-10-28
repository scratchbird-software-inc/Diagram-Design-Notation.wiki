[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# cmmn.complete@1

Full CMMN 1.1 notation: case plan model container, typed tasks (human/process/decision, blocking, discretionary), timer/user event listeners, stage variants, milestones, sentries with on-part/if-part and criterion attachment, plan-item decorators (required/repetition/manual activation/completion), case file items, planning tables, dependency and on-part connectors.

graph projection CMMN case diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-cmmn-complete-1)

## Primary palette

[`cmmn.casefile`](DDN-reference-roles-cmmn-casefile) [`cmmn.caseplan`](DDN-reference-roles-cmmn-caseplan) [`cmmn.decisiontask`](DDN-reference-roles-cmmn-decisiontask) [`cmmn.humantask`](DDN-reference-roles-cmmn-humantask) [`cmmn.milestone`](DDN-reference-roles-cmmn-milestone) [`cmmn.processtask`](DDN-reference-roles-cmmn-processtask) [`cmmn.sentry`](DDN-reference-roles-cmmn-sentry) [`cmmn.stage`](DDN-reference-roles-cmmn-stage) [`cmmn.task`](DDN-reference-roles-cmmn-task) [`cmmn.timerevent`](DDN-reference-roles-cmmn-timerevent) [`cmmn.userevent`](DDN-reference-roles-cmmn-userevent)

Additional context roles

[`analysis.task`](DDN-reference-roles-analysis-task)

## Relationship roles

[`cmmn.dependency`](DDN-reference-roles-relation-cmmn-dependency) [`cmmn.sentryref`](DDN-reference-roles-relation-cmmn-sentryref)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `cmmn.dependency` | analysis.task, cmmn.casefile, cmmn.decisiontask, cmmn.humantask, cmmn.milestone, cmmn.processtask, cmmn.sentry, cmmn.stage, cmmn.task, cmmn.timerevent, cmmn.userevent | analysis.task, cmmn.casefile, cmmn.decisiontask, cmmn.humantask, cmmn.milestone, cmmn.processtask, cmmn.sentry, cmmn.stage, cmmn.task, cmmn.timerevent, cmmn.userevent | Not allowed |
| `cmmn.sentryref` | cmmn.casefile, cmmn.timerevent, cmmn.userevent | cmmn.sentry | Not allowed |

## Profile verification

- Sentries are placed inside a stage frame and declare entry or exit.

- Keep stage, milestone, sentry and dependency identities separate; no case execution follows from drawing them.

- Exactly one case plan per completed view; add task variants, events and case-file items.

- Decorator owners, sentry attachment/on-part references and planning table applicability must validate.

- Preserve discretionary/required/repetition/manual-activation notation as declared metadata; it does not execute case behavior.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "cmmn.complete@1"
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

- case engine/execution semantics

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/cmmn-complete-1.html). Current contract: `ddn-next-1`, utility API 1.0.

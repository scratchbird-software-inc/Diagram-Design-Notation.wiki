[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# qplan.sheet@1

Quality plan (initial pack): the steps of a process in the order written, as a table, and for each step the characteristics to be controlled, the method used for each, its acceptance criterion, who is responsible and the evidence kept. A header band holds the name and revision of the plan and its scope as written. The lists of a step are aligned by position: the k-th method, criterion and evidence belong to the k-th characteristic. A step is numbered as the author wrote it, or by its position in the order written. Optional feeds links join a step to a later one and are listed under the table. A caption gives "s steps, c controls". It records what the author wrote: it never certifies anything, never runs or schedules inspection, never says that a criterion was met, and computes no coverage, completeness, pass or fail.

graph projection Quality plan

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-qplan-sheet-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`sysml.trace`](DDN-reference-roles-relation-sysml-trace)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.trace` | object | object | Allowed |

## Profile verification

- The view options (all text) are plan (the name and revision of the plan exactly as written, drawn in a header band; required) and qplan_scope (optional: the scope as written, drawn in the header band under the plan name). plan is not prefixed because no other profile uses that name; qplan_scope is prefixed so that it cannot be mistaken for the options named scope elsewhere. Each step is an element with the role object and x_qplan.kind step (optional: a missing kind is accepted as step). Its title is the name of the step. Optional x_qplan fields, all text as written: number (the step number, for example 10 or 20A; a number written without quotes is read as the number it is and drawn as its digits), owner (a role or a name), note, and the four lists characteristics, methods, criteria and evidence. Elements with the role note stand to the right.

- The four lists are text; each list is split at EVERY semicolon (a semicolon inside brackets is not special), each item trimmed; empty items at the end are dropped and empty items in the middle are kept (they hold their position). The lists are aligned by position: item k of methods, criteria and evidence belongs to item k of characteristics. methods, criteria and evidence may have fewer items than characteristics (the missing cells are drawn empty) but not more (an error). A step with no characteristics is one row with its name only.

- Steps are drawn in the order written, top to bottom, in a table with the columns Step, Characteristic, Method, Acceptance criterion, Owner and Evidence. A step is one block of rows: as many rows as the longest of its four lists (at least one), the step cell (number, name and note) and the owner cell spanning the block. A step with no number written takes its position among all steps in the order written, counted from 1, and is drawn with it. Every authored text is drawn: columns and rows grow, nothing is cut. Each link is a connect with the relation role sysml.trace, written from the earlier step to a later step it feeds ("this feeds that"); it is drawn as a small arrow in a flow column to the left of the table and numbered with a badge in the order written, and a numbered list under the caption gives each one as "n. A feeds B". Ordinary sequence needs no link. sysml.trace is used because it is an existing directed link that claims nothing stronger than "is connected to".

- The only derived values are the caption "s steps, c controls" (s the number of steps, c the number of non-empty characteristics items over all steps) and the automatic step numbers. There is no coverage score, no completeness claim, no pass or fail and no readiness, and no diagnostic about the number of steps or controls.

- DDN-QPLAN-PLAN: no plan text is a warning while drafting and an error in a review. DDN-QPLAN-KIND (error): an x_qplan.kind other than step. DDN-QPLAN-LISTS (error): methods, criteria or evidence has more items than characteristics. DDN-QPLAN-CRITERION (warning): a characteristic with no acceptance criterion at the same position. DDN-QPLAN-METHOD (warning): a characteristic with no method at the same position. DDN-QPLAN-OWNER (warning): a step with controls but no owner. DDN-QPLAN-LINK (error): a link to or from something that is not a step, from a step to itself, or to an earlier step in the order written (not drawn, not counted). DDN-QPLAN-DUPLICATE (warning): two steps with the same number text (compared ignoring capital letters and extra spaces), or the same link written twice (drawn and counted once). DDN-QPLAN-EMPTY (warning): no step. Not in version 1: certification, inspection scheduling or frequency calculation, sampling plans, statistical rules, reaction plans as structured data (a reaction plan can be written in the note), measurement-system analysis, revision history.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "qplan.sheet@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the plan name (and scope) in the view; create one object for each step in the order of the process and fill characteristics, methods, criteria and evidence as lists separated by semicolons, in the same order; set the owner; connect a step to a later step it feeds when that needs to be shown.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- certification

- inspection scheduling or frequency calculation

- sampling plans

- statistical rules

- reaction plans as structured data

- measurement-system analysis

- revision history

- saying that a criterion was met

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/qplan-sheet-1.html). Current contract: `ddn-next-1`, utility API 1.0.

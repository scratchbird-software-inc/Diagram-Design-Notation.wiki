[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# val.plan@1

Validation planning (initial pack): a validation plan record of what a thing is intended to be used for, who the stakeholders are, the scenarios chosen to test whether it fits that use, the acceptance criteria of each scenario, what was observed and the result the author records. A header band holds the name of the plan, the intended use as written and a note. A row of stakeholder chips follows (the title, then the concern in a smaller line), then one table with the columns No., Scenario (the id, then the title as written), Stakeholders (the matched stakeholder titles, one on each line), Acceptance criteria (a box for each criterion, ticked when a met item matches it, and the tally p of n), Observed and Result (a white chip with a coloured outline and dot for each word). A caption gives the counts. The plan only writes down what the author wrote: it never certifies fitness for use, never decides that a scenario passed, never samples, scores or computes a coverage, and a result is only the author's recorded word.

graph projection Validation planning

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-val-plan-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are val_plan (text: the name of the plan exactly as written; required), val_use (text: the intended use exactly as written; required) and val_note (text; optional). All three are prefixed so that they cannot be mistaken for another profile's options. An element is an object with x_val.kind stakeholder or scenario. A stakeholder is drawn as a chip in the order written: its title is the stakeholder or group, x_val.concern is an optional text as written. A scenario is a row of the table in the order written: its title is the scenario as written, x_val.id is text as written, x_val.stakeholders is a list separated by semicolons of stakeholder titles, x_val.criteria is a list separated by semicolons of the acceptance criteria (one on each line), x_val.met is a list separated by semicolons of the criteria recorded as met, x_val.observed is text as written, x_val.result is one of the fixed lowercase words not run, passed, failed, inconclusive (missing is allowed and drawn blank) and x_val.note is text as written. A stakeholder item matches a stakeholder element when the two texts are equal ignoring capital letters and spaces at both ends; the Stakeholders cell draws the title of the matched element, or the item as written when nothing matches. A met item matches a criteria item in the same way; a criterion is ticked when a met item matches it. The tally is p of n (the matched criteria, the criteria), drawn only when the scenario has criteria; a met item that matches no criterion is drawn after the criteria with a ticked box and the words (not in criteria) and is not counted in p. The rows are numbered 1, 2, 3 in the order written. The caption is n scenarios, a colon, one count for each result in the order not run, passed, failed, inconclusive written name and count (zero counts left out), a semicolon and s stakeholders; a scenario with a missing or unknown result is counted in n only. There is no percentage, no overall verdict and no fitness statement. Every authored text is drawn; nothing is cut. An element with no kind or an unknown kind is listed under a last heading.

- DDN-VAL-PLAN: no val_plan, or no val_use, is a warning while drafting and an error in a review. DDN-VAL-KIND: an unknown kind is an error; a missing kind is a warning while drafting and an error in a review. DDN-VAL-RESULT (error): a result word that is not one of the four fixed words. DDN-VAL-STAKEHOLDER: a scenario that names a stakeholder that no element has is an error; a scenario with no stakeholders is a warning. DDN-VAL-MET (warning): a met item that matches no criteria item. DDN-VAL-PASSED (warning): a scenario with the result passed that has a criterion not recorded as met (passed with criteria outstanding), or no observation. DDN-VAL-CRITERIA (warning): a scenario with no criteria. DDN-VAL-UNUSED (warning): a stakeholder named by no scenario. DDN-VAL-DUPLICATE (warning): two scenarios with the same id text, or two stakeholders with the same title. DDN-VAL-EMPTY (warning): no scenario. No diagnostic is made about the number of scenarios or about how well the scenarios cover the intended use. Not in version 1: certification or sign-off, test automation or execution, traceability matrices to requirements (other profiles cover requirements), sampling or statistics, schedules.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "val.plan@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the plan in the view as val_plan, the intended use as val_use (and val_note if it applies); create one object for each stakeholder (kind stakeholder, with an optional concern) and one for each scenario in the order you want it shown, with its kind, id, stakeholders, criteria, met items, observation and result word.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- certification or sign-off

- test automation or execution

- traceability matrices to requirements

- sampling or statistics

- schedules

- automatic fitness-for-use certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/val-plan-1.html). Current contract: `ddn-next-1`, utility API 1.0.

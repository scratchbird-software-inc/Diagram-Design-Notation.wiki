[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# slr.review@1

Service-level review (initial pack): a record of the service levels an author wrote down and of the observations the author supplies. A header band holds the name and period of the review, the agreement the objectives are recorded from and a note. One table follows with the columns No., Objective (the identifier, then the objective as written, then the service and the measure), Window (the measurement window as written), Target (the symbol >= or <=, the number and the unit), Observed (the number and the unit and, when it is computed, the words computed from good / total with the good and total numbers), Gauge (a bar from a minimum to a maximum with a labelled target tick and a marker for the observation), Result (a chip with the word met or missed), Margin (the observation minus the target, with a sign) and Note. A caption gives the number of objectives and how many are met and missed. The objectives are only records of what was written: nothing in DDN reads or interprets a contract, computes a penalty, credit or fee, ranks suppliers or says that a service is good or bad beyond the fixed words met and missed.

graph projection Service-level reviews

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-slr-review-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are slr_review (text: the name and period of the review exactly as written; required), slr_agreement (text: which agreement or objective document the objectives are recorded from, as written; optional) and slr_note (text; optional). All three are prefixed so that they cannot be mistaken for another profile's options. An objective is an element with the role object and x_slr.kind objective (a missing kind is accepted; any other word is an error). Its title is the objective as written. x_slr.id, x_slr.service, x_slr.window (the measurement window, never parsed), x_slr.measure (for example availability), x_slr.unit (for example % or ms) and x_slr.note are text as written. x_slr.target is a finite number. x_slr.goal is one of the fixed lowercase words atleast (the observation must be at least the target) or atmost (the observation must be at most the target); it is required when a target is written. The observation is EITHER x_slr.observed (a finite number the author supplies) OR the pair x_slr.good and x_slr.total (finite numbers, good not negative and total greater than 0): the observation is then good / total x 100 and is drawn with the words computed from good / total, and the unit is taken as % unless a unit is written. x_slr.min and x_slr.max (finite numbers; optional) are the ends of the gauge; without them the gauge runs from 0 to the nice maximum of the larger of the target and the observation (the same rule as the monitoring snapshot: 1, 2 or 5 times a power of ten, at most 5 steps). Every comparison and the computed percentage use values rounded to 12 significant digits; a number is displayed with at most 4 decimals and trailing zeros removed. The result is met when the goal is atleast and the observation is at least the target, or the goal is atmost and the observation is at most the target (a value exactly on the target is met), and missed otherwise; there is no result when the target, the goal or the observation is missing or unusable. The margin is the observation minus the target (rounded to 12 significant digits), drawn with an explicit + or - sign and the unit, and as 0 when the two are equal. An observation that lies outside the gauge range is drawn at the nearest end with the words off scale; a target outside the range is labelled (off scale) and has no tick. Rows stand in the order written and are numbered 1, 2, 3. The caption is n objectives followed by a colon and the count met and the count missed (written m met, x missed), zero counts left out; an objective with no result counts only in n. There is no average, no weighting, no score, no percentage of objectives met, no overall verdict, no credit and no penalty. Every authored text is drawn; nothing is cut.

- DDN-SLR-REVIEW: no slr_review is a warning while drafting and an error in a review. DDN-SLR-KIND (error): a kind that is not objective. DDN-SLR-VALUE (error): a target, observed, good, total, min or max that is not a finite number, a negative good, or a total that is not greater than 0. DDN-SLR-GOAL (error): a goal that is not atleast or atmost; (warning): a target with no goal. DDN-SLR-OBSERVATION (error): observed written together with good or total; only one of good and total; (warning): an objective with a target and no observation. DDN-SLR-RANGE (error): min not less than max. DDN-SLR-WINDOW (warning): an objective with no window. DDN-SLR-GOOD (error): good greater than total. DDN-SLR-DUPLICATE (warning): two objectives with the same id text (compared ignoring capital letters and spaces at both ends). DDN-SLR-EMPTY (warning): no objective. No diagnostic is made about the number of objectives, about the wording of any agreement or about penalties. Not in version 1: reading or interpreting contracts, penalties, credits or fees, error-budget burn rates over time, multi-window or rolling calculations, weighting or scoring, supplier ranking, ingestion of raw measurements and percentiles from raw samples (a percentile figure can only be typed in as observed).

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "slr.review@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name and period of the review in the view as slr_review (and slr_agreement and slr_note if they apply); create one object for each objective in the order you want it shown, with its id, service, window, measure, unit, target, goal (atleast or atmost) and either the observed number or good and total.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- reading or interpreting contracts

- penalties, credits or fees

- error-budget burn rates over time

- multi-window or rolling calculations

- weighting or scoring

- supplier ranking

- ingestion of raw measurements

- percentiles from raw samples

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/slr-review-1.html). Current contract: `ddn-next-1`, utility API 1.0.

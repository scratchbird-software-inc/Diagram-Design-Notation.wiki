[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# rrp.plan@1

Risk response plan (initial pack): for each risk the author chose to plan for, the response, the owner, the trigger that would start it, the actions, the residual assessment against the starting assessment, who accepted any residual risk and the follow-up evidence. A header band holds the name of the plan, the author's ladder of assessment level names from lowest to highest and a note as written. A table lists the plans in the order written with the columns No., Risk, Response, Owner, Trigger, Actions, Before, After, Change, Accepted by, Evidence and Status; the Response cell is a chip with the word, the Before and After cells show the level name and a small ladder of boxes (one for each level, filled up to the level) and the Change cell holds the word lower, same or higher. A caption gives "n plans: m mitigate, a avoid, t transfer, c accept, e escalate; r lower, s same, h higher". It records what the author wrote: it never accepts a residual risk on anyone's behalf, never executes or schedules a remedy, never scores risk and never says that a plan is adequate.

graph projection Risk response plan

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-rrp-plan-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are rrp_plan (the name of the plan exactly as written; required), rrp_levels (the author's ordered list of assessment level names from lowest to highest, separated by semicolons, for example low; medium; high; severe; required; at least two different names) and rrp_note (optional). All three are prefixed so that they cannot be mistaken for another profile's options (scale and others are used elsewhere); the plan never supplies, expands or checks a scale and never scores a risk. rrp_levels is split at every semicolon, each name trimmed, empty names dropped; two names are the same when they are equal ignoring capital letters, spaces at both ends and repeated spaces. A plan is an element with the role object and x_rrp.kind plan (a missing kind is accepted): the title is the risk statement; x_rrp.id is the identifier as written (never checked against any register), x_rrp.response is one of the fixed lowercase words avoid, mitigate, transfer, accept, escalate (any other word is an error), x_rrp.owner is text as written, x_rrp.trigger is the condition or event that starts the response as written, x_rrp.actions is a list of actions separated by semicolons (each drawn on its own line with a bullet), x_rrp.before is the starting assessment and x_rrp.after the residual assessment (each one of the rrp_levels names, ignoring capital letters and spaces at both ends), x_rrp.accepted_by is who accepted the residual risk as written, x_rrp.evidence is the follow-up evidence as written, x_rrp.status is one of planned, active, closed (missing is allowed and drawn blank; any other word is an error) and x_rrp.note is an optional note. Elements with the role note stand to the right.

- Plans are drawn in the order written, top to bottom, in a table with the columns No., Risk (the identifier, then the statement, then the note when written), Response, Owner, Trigger, Actions, Before, After, Change, Accepted by, Evidence and Status. The Response cell is a white chip with an outline and a dot of one colour for each word (so that it is read on a light and on a dark surface). The Before and After cells show the level name as written in rrp_levels and below it the ladder: one small box for each level, left to right, the boxes up to and including the level filled (with a dark ink, or with the accent of the theme under a dark theme, so that they stay visible) and the others empty (drawn as an outline). A missing or unrecognised assessment shows the text as written (if any) and a ladder of empty boxes. The header band shows the plan name, the ladder of level names as a row left to right (an arrow between neighbouring names) and the note. Every column and row grows to hold every word; nothing is cut. The plan records what was written: it never accepts a residual risk for anyone, never executes or schedules a remedy and never says that a plan is adequate.

- The Change cell holds the word lower when after is below before in rrp_levels, same when they are the same level, higher when after is above before, and nothing when either is missing or not one of the levels. The plan numbers (1, 2, 3 in the order written), the Change words and the caption are the only derived values: "n plans: m mitigate, a avoid, t transfer, c accept, e escalate; r lower, s same, h higher" (a count of zero is left out of each list; the singular plan for 1; a plan with a missing or unknown response is counted only in n; the part after the semicolon is left out when no plan has a Change word). There is no score, percentage, adequacy or approval statement, and no diagnostic about the number of plans or about coverage of a risk register.

- DDN-RRP-PLAN: no rrp_plan is a warning while drafting and an error in a review. DDN-RRP-LEVELS: rrp_levels with fewer than two different names, or a name written twice, is an error; no rrp_levels is a warning while drafting and an error in a review. DDN-RRP-RESPONSE: a response that is not one of the five words is an error; a missing response is a warning while drafting and an error in a review. DDN-RRP-STATE: a before or after that is not one of the levels is an error (checked only when the levels are written); a missing one is a warning. DDN-RRP-KIND (error): an unknown x_rrp.kind. DDN-RRP-STATUS (error): an unknown status word. DDN-RRP-ACCEPT (warning): response accept with no accepted_by (residual risk accepted by no named person). DDN-RRP-OWNER (warning): a plan with actions and no owner. DDN-RRP-TRIGGER (warning): a plan with no trigger. DDN-RRP-HIGHER (warning): after above before (residual assessment above the starting assessment). DDN-RRP-CLOSED (warning): status closed with no evidence (closed without follow-up evidence). DDN-RRP-DUPLICATE (warning): two plans with the same id text (compared ignoring capital letters and extra spaces). DDN-RRP-EMPTY (warning): no plan. Not in version 1: a risk register or scoring (the plan only records the author's level names), probability and impact grids, execution, scheduling or reminders, automatic acceptance or sign-off, cost, links to other records.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "rrp.plan@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the plan name in the view as rrp_plan and the ordered assessment level names as rrp_levels (and rrp_note if it applies); create one object for each risk you plan for, in the order you want it shown, with its id, response, owner, trigger, actions (separated by semicolons), before and after (each one of the levels), accepted_by, evidence and status.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- a risk register or scoring

- probability and impact grids

- execution of a remedy

- scheduling or reminders

- automatic acceptance or sign-off of a residual risk

- cost

- links to other records

- claiming that a plan is adequate

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/rrp-plan-1.html). Current contract: `ddn-next-1`, utility API 1.0.

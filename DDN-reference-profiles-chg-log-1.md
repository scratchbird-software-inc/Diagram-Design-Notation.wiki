[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# chg.log@1

Change enablement (initial pack): a change record log that writes down what the author wrote about each change. A header band holds the name of the log and a note. One table follows with the columns No., Change (the identifier, then the change as written, then its note), Type (as written), Affected (one object on each line), Plan (as written), Review criteria (each criterion on its own line with a box before it, ticked when a recorded-as-met item matches it, then the tally p of n), Approval records (each record on its own line: the person as written and a chip with the decision word approved, rejected or deferred), Status (a chip with the word proposed, approved, scheduled, implemented, closed or cancelled) and Outcome (a chip with the word successful, partial, failed or rolled back and, under it, the result as written). A caption gives the number of changes and the number in each status. An approval here is only a written record of someone's decision: nothing in DDN approves, blocks, performs or schedules a change, and nothing judges whether a change was good.

graph projection Change enablement

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chg-log-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are chg_log (text: the name of the change log exactly as written; required) and chg_note (text; optional). Both are prefixed so that they cannot be mistaken for another profile's options. A change is an element with the role object and x_chg.kind change (a missing kind is accepted; any other word is an error). Its title is the change as written. x_chg.id (text as written), x_chg.type (text as written, for example standard or emergency; never validated), x_chg.affected (a semicolon list of the affected objects as written, drawn one on each line), x_chg.plan (text as written), x_chg.criteria (a semicolon list: the criteria the review will use), x_chg.met (a semicolon list: the criteria recorded as met; each item is matched to a criteria item ignoring capital letters and spaces at both ends), x_chg.approvals (a semicolon list of records of the form Who: decision, split at the LAST colon, so a Who text may contain colons; the decision is one of the fixed lowercase words approved, rejected or deferred; the Who text is as written), x_chg.status (one of the fixed lowercase words proposed, approved, scheduled, implemented, closed or cancelled; any other word is an error; missing is allowed and drawn blank), x_chg.outcome (one of successful, partial, failed or rolled back; any other word is an error; missing is allowed), x_chg.result (text as written: what was observed) and x_chg.note (text). Rows stand in the order written and are numbered 1, 2, 3. A criterion is ticked when a met item matches it; the tally p of n counts the criteria that are ticked out of all the criteria (only when the change has criteria). A met item that matches no criterion is still drawn, ticked, with the words (not in criteria). A record that does not parse, or a status, an outcome or a decision that is not one of the words, is still drawn as written. The caption is n changes followed by a colon and one count for each status in the order proposed, approved, scheduled, implemented, closed, cancelled, written name x, zero counts left out; a change with a missing or unknown status counts only in n. There is no percentage, no success rate, no risk rating and no authorisation wording. Every authored text is drawn; nothing is cut.

- DDN-CHG-LOG: no chg_log is a warning while drafting and an error in a review. DDN-CHG-KIND (error): a kind that is not change. DDN-CHG-STATUS (error): a status that is not one of the six words. DDN-CHG-OUTCOME (error): an outcome that is not one of the four words. DDN-CHG-APPROVAL (error): an approval record with no colon or no Who text, or a decision that is not approved, rejected or deferred. DDN-CHG-MET (warning): a met item that matches no criteria item. DDN-CHG-NOAPPROVAL (warning): status scheduled, implemented or closed with no approved record (the warning is about the record only). DDN-CHG-REJECTED (warning): a rejected record on a change whose status is scheduled, implemented or closed. DDN-CHG-OUTCOMEEARLY (warning): an outcome on a change whose status is proposed, approved, scheduled or cancelled. DDN-CHG-CLOSED (warning): status closed with no outcome. DDN-CHG-PLAN (warning): a change with no plan. DDN-CHG-AFFECTED (warning): a change with no affected objects. DDN-CHG-DUPLICATE (warning): two changes with the same id text (compared ignoring capital letters and spaces at both ends). DDN-CHG-EMPTY (warning): no change. No diagnostic is made about the number of changes, timing, collisions between changes or risk. Not in version 1: authorisation or workflow enforcement, change calendars and collision detection, risk scoring, rollback automation, links to configuration items, emergency-change policy and any rule on how many approvals a status needs (that is the organisation's, not DDN's).

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "chg.log@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the log in the view as chg_log (and chg_note if it applies); create one object for each change in the order you want it shown, with its id, type, affected objects (separated by semicolons), plan, criteria, the criteria that are met, approval records (Who: approved, rejected or deferred), status, outcome and result.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- authorisation or workflow enforcement

- change calendars and collision detection

- risk scoring

- rollback automation

- links to configuration items

- emergency-change policy

- any rule on how many approvals a status needs

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/chg-log-1.html). Current contract: `ddn-next-1`, utility API 1.0.

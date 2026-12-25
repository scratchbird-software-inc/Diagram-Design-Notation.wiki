[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# a3.sheet@1

A3 problem-solving sheet: a one-page record of one problem as the team thought it through, drawn as a bordered sheet with a header strip (owner and date) and seven numbered sections read down the left column and then the right: 1 Background, 2 Current condition, 3 Target, 4 Analysis, then 5 Countermeasures, 6 Plan and 7 Follow-up. Entries are facts, measures, actions and evidence with optional owner and due date; a measure shows its baseline, target and unit as written. The drawing counts, in Countermeasures and Plan, how many actions have an owner. It records the team's thinking; it never claims that the analysis found the true root cause.

graph projection A3 problem solving

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-a3-sheet-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each section is an element with the role container and x_a3.section: background, current, target, analysis, countermeasures, plan or followup. The seven sections are always drawn in that order, numbered 1 to 7, the first four in the left column and the last three in the right, whatever order the containers are written in; a container's own title is not drawn. Each entry is an element with the role object written indented under its section, in the order written; x_a3.note is a short text drawn under the entry's title, x_a3.owner is drawn as written, and x_a3.kind (fact, measure, action or evidence) is drawn as a small word badge. The view's own title is the title of the sheet and the view options owner and date (text, shown as written, never checked) are drawn in a header strip. Nothing is inferred.

- An entry of kind measure may set x_a3.baseline and x_a3.target (numbers) and x_a3.unit (text); the drawing shows them as written ("12.5 -> 8 min") with no arithmetic. An entry of kind action may set x_a3.due (a date, YYYY-MM-DD), drawn as "Due: ..." The only derived value is, in Countermeasures and in Plan, when the section holds at least one entry of kind action, the line "k of m actions have an owner" (m counts the actions of the section, k those with an owner). There is no status, no score and no progress figure.

- A container with no section is a warning while drafting and an error in a review; an unknown section, two containers for the same section and an entry in two sections are errors (all DDN-A3-SECTION). An entry in no section is listed under the sheet with the same code (a warning while drafting, an error in a review). A section with no entries, or with no container, is the warning DDN-A3-EMPTY. A Target section with a container but no measure entry that has a numeric target is the warning DDN-A3-TARGET. Countermeasures with entries while Analysis has none is the warning DDN-A3-ANALYSIS: countermeasures need some analysis behind them. An action with no owner is the warning DDN-A3-OWNER. A due date that is not a real date is the error DDN-A3-DATE. A baseline or target on a measure that is not a number is the error DDN-A3-NUMBER. Not in version 1: automatic root-cause conclusions, the older six-section variants, sign-off or approval flow, images or charts stored inside a section, several sheets on one page, effectiveness scoring.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "a3.sheet@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the seven sections and set each one's section; add entries under them and set each one's kind, note and owner; on a measure entry set the baseline, target and unit; on an action set the due date; set the view's owner and date.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- automatic root-cause conclusions

- the older six-section variants

- sign-off or approval flow

- images or charts stored inside a section

- several sheets on one page

- effectiveness scoring

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/a3-sheet-1.html). Current contract: `ddn-next-1`, utility API 1.0.

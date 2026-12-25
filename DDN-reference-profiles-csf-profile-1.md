[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# csf.profile@1

Cybersecurity current and target profile (initial pack): for each outcome the author chooses to include, the current state, the target state, the evidence for the current state and the improvement action for a gap, in the style of a NIST CSF 2.0 profile. A header band holds the profile name, the author's ladder of state names from lowest to highest and a note as written. A table lists the outcomes in the order written under full-width function headings, with the columns Outcome, Current, Target, Gap, Evidence and Action; the Current and Target cells show the state name and a small ladder of boxes (one for each state, filled up to the state) so that the two can be compared by eye, and the Gap cell holds the word below target, at target or above target. A caption gives "n outcomes: b below target, a at target, o above target (u unset)". It records what the author wrote: it never certifies conformance to anything, never scores or rates maturity, never says that a profile is complete and never supplies or checks the framework's outcome catalogue.

graph projection Cybersecurity profile

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-csf-profile-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are csf_profile (the name of the profile exactly as written, for example Payments platform; required), csf_levels (the author's ordered list of state names from lowest to highest, separated by semicolons, for example not started; partial; implemented; verified; required) and csf_note (optional, for example which framework version was used). All three are prefixed so that they cannot be mistaken for another profile's options (profile and levels are used elsewhere); the profile never supplies, expands or checks a scale or an outcome catalogue. csf_levels is split at every semicolon, each name trimmed, empty names dropped; two names are the same when they are equal ignoring capital letters, spaces at both ends and repeated spaces. An outcome is an element with the role object and x_csf.kind outcome (a missing kind is accepted): the title is the outcome statement, x_csf.outcome the identifier as written (for example GV.OC-01, never checked against any catalogue), x_csf.function the function as written (for example Govern), x_csf.category an optional category as written, x_csf.current and x_csf.target a state name, x_csf.evidence the evidence for the current state as written, x_csf.action the improvement action as written and x_csf.note an optional note. Elements with the role note stand to the right. A current and a target profile are two columns of one outcome list here, not two documents.

- Outcomes are drawn in the order written, top to bottom, in a table with the columns Outcome (identifier, then statement, then the category as Category: text and the note when written), Current, Target, Gap, Evidence and Action. Consecutive outcomes with the same function text (compared ignoring capital letters, spaces at both ends and repeated spaces) stand under one full-width heading row that shows the function as written the first time; the same function written again later, not next to the first, gets a heading again. An outcome with no function text stands under no heading, except that one that follows an outcome that has function text begins a heading row of the fixed words No function written. A state matches a level when it is equal to it by the same comparison; the first matching level is used when the levels repeat a name. The Current and Target cells show the level name as written in csf_levels (the name as written there, not as written in the outcome), and below it the ladder: one small box for each level, left to right, the boxes up to and including the level of the state filled (with a dark ink, or with the accent of the theme under a dark theme, so that they stay visible) and the others empty (drawn as an outline). A missing or unrecognised state shows the text as written (if any) and a ladder of empty boxes. The header band shows the profile name, the ladder of level names as a row left to right (an arrow between neighbouring names) and the note. Every column and row grows to hold every word; nothing is cut.

- The Gap cell holds the word below target when the current state is lower in csf_levels than the target, at target when they are the same level, above target when the current state is higher, and nothing when either state is missing or not one of the levels. These words and the caption are the only derived values: "n outcomes: b below target, a at target, o above target (u unset)" (a count of zero is left out of the list; u counts the outcomes with a missing or unrecognised current or target state; the singular outcome for 1; with no outcome the caption is 0 outcomes). There is no score, no percentage, no maturity level for the profile or for a function, no average and no statement that the profile is complete, compliant or certified, and no diagnostic about the number of outcomes or about coverage of the framework. Text that has no place in the table is not left out: the table grows.

- DDN-CSF-PROFILE: no csf_profile is a warning while drafting and an error in a review. DDN-CSF-LEVELS: csf_levels with fewer than two different names, or a name written twice, is an error; no csf_levels is a warning while drafting and an error in a review. DDN-CSF-STATE: a current or target that is not one of the levels is an error (checked only when the levels are written); a missing current or target is a warning while drafting and an error in a review. DDN-CSF-KIND (error): an unknown x_csf.kind. DDN-CSF-EVIDENCE (warning): an outcome whose current state is above the lowest level and that has no evidence (state claimed without evidence). DDN-CSF-ACTION (warning): an outcome below its target with no action. DDN-CSF-DUPLICATE (warning): two outcomes with the same identifier text (compared ignoring capital letters and extra spaces). DDN-CSF-EMPTY (warning): no outcome. Not in version 1: the NIST CSF outcome catalogue itself, tiers, implementation examples, informative references, automatic numeric maturity or compliance scores, certification, comparing two profiles automatically, organisational profiles of several systems.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "csf.profile@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the profile name in the view as csf_profile and the ordered state names as csf_levels (and csf_note if it applies); create one object for each outcome you choose to include, in the order you want it shown, with its outcome identifier, function, current and target state (one of the levels), evidence and improvement action.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- the NIST CSF outcome catalogue itself

- tiers

- implementation examples

- informative references

- automatic numeric maturity or compliance scores

- certification

- comparing two profiles automatically

- organisational profiles of several systems

- claiming that a profile is complete or compliant

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/csf-profile-1.html). Current contract: `ddn-next-1`, utility API 1.0.

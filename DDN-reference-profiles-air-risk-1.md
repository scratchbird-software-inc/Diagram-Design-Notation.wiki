[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# air.risk@1

AI risk assessment (initial pack): one record of an AI system in the style of an AI risk management record. A header band holds the name of the system, its intended purpose, a note and, when the author wrote lifecycle stages, a strip of boxes with the stage names in order. A row of chips holds the stakeholders (the title and, in a smaller line, the interest). A table lists the risks the author identified in the order written, numbered 1, 2, 3, with the columns No., Risk, Stakeholders, Stage, Framework, Evaluation, Response, Action and Status; the Response cell is a chip with the fixed word mitigate, accept, transfer, avoid or monitor. A caption gives "n risks: m mitigate, a accept, t transfer, v avoid, o monitor; s stakeholders". It records what the author wrote: it never judges a system safe, fair or legally compliant, never assigns a risk score, never supplies or validates the catalogue of any framework and never says that the list of risks is complete.

graph projection AI risk assessment

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-air-risk-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are air_system (the name of the AI system as written; required), air_purpose (its intended purpose as written; required), air_stages (the author's ordered lifecycle stage names separated by semicolons, for example design; data; training; evaluation; deployment; operation; optional) and air_note (optional). All four are prefixed so that they cannot be mistaken for another profile's options (scale and others are used elsewhere); the profile never supplies a lifecycle, a risk scale or a framework catalogue. air_stages is split at every semicolon, each name trimmed, empty names dropped; two names are the same when they are equal ignoring capital letters, spaces at both ends and repeated spaces. A stakeholder is an element with the role object and x_air.kind stakeholder: the title is the stakeholder or group and x_air.interest is the interest as written. A risk is an element with the role object and x_air.kind risk (a missing kind is accepted as risk): the title is the risk statement; x_air.stakeholders is a list of stakeholder titles separated by semicolons, each matched to a stakeholder element ignoring capital letters and spaces at both ends; x_air.stage is the lifecycle stage; x_air.framework is the author's mapping to framework functions (for example MAP 1.1; MEASURE 2.5), drawn as written and never validated; x_air.evaluation is what was evaluated, how and the result, as written; x_air.response is one of the fixed lowercase words mitigate, accept, transfer, avoid, monitor; x_air.action is what is done, as written; x_air.status is open, in progress or done; x_air.note is an optional note. Elements with the role note stand to the right.

- Under the header band stands the strip of lifecycle stages (only when air_stages is written): one box for each name, in the order written, left to right with an arrow between neighbours. Under it stands one row of chips for the stakeholders in the order written (the title and, in a smaller line under it, the interest). Under them stands one table with the columns No., Risk, Stakeholders, Stage, Framework, Evaluation, Response, Action and Status. The risks are numbered 1, 2, 3 in the order written. The Stakeholders cell lists the stakeholder names as written in the risk, one to a line; the Stage cell shows the stage as written (the strip is not highlighted for a risk); the Response cell is a chip holding the word, white with an outline and a dot of one colour for each word; the Status cell shows the status as written (blank when missing). Every column and row grows to hold every word; nothing is cut.

- The only derived values are the risk numbers and the caption "n risks: m mitigate, a accept, t transfer, v avoid, o monitor; s stakeholders" (a count of zero is left out of the list of responses; the singular risk and stakeholder for 1; a risk with a missing or unknown response is in n only). There is no score, rank, level, high, medium or low, percentage, coverage or completeness statement, and no diagnostic about the number of risks or stakeholders or about coverage of any framework.

- DDN-AIR-SYSTEM: no air_system or no air_purpose is a warning while drafting and an error in a review. DDN-AIR-KIND (error): an unknown x_air.kind. DDN-AIR-RESPONSE: an unknown response word is an error; a missing response is a warning while drafting and an error in a review. DDN-AIR-STAKEHOLDER: a risk that names a stakeholder that no stakeholder element has is an error; a risk with no stakeholders is a warning. DDN-AIR-STAGE: a risk with no stage is a warning; when air_stages is written, a risk stage that is not one of the names is an error (without air_stages a stage that is written is drawn as written and not checked). DDN-AIR-STAGES (error): air_stages repeats a name. DDN-AIR-EVALUATION (warning): a risk with the response accept or monitor and no evaluation text (response chosen without an evaluation). DDN-AIR-ACTION (warning): a risk with the response mitigate, transfer or avoid and no action. DDN-AIR-STATUS (error): a status that is not open, in progress or done. DDN-AIR-DUPLICATE (warning): two stakeholders or two risks with the same title ignoring capital letters and extra spaces. DDN-AIR-EMPTY (warning): no risk. Not in version 1: any risk scoring or tiering, fairness or bias metrics, legal compliance claims or mapping to a specific law, certification, the NIST AI RMF catalogue itself or its profiles, model cards or datasheets, monitoring data, incident handling (the incident profiles cover it).

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "air.risk@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the system name and purpose in the view as air_system and air_purpose (and the ordered stage names as air_stages, and air_note if it applies); create one object with x_air.kind stakeholder for each stakeholder, and one object for each risk, in the order you want it shown, with its stakeholders, stage, framework mapping, evaluation, response, action and status.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- any risk scoring or tiering

- fairness or bias metrics

- legal compliance claims or mapping to a specific law

- certification

- the NIST AI RMF catalogue itself or its profiles

- model cards or datasheets

- monitoring data

- incident handling (the incident profiles cover it)

- claiming that a system is safe, fair or compliant, or that the list of risks is complete

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/air-risk-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# review.sheet@1

Sprint review sheet: the sprint goal, the increment evidence the team showed, the outcomes it reports, the stakeholder feedback it received and the backlog changes proposed as a result, as the team wrote them down. A header band carries the sprint goal and the sprint label as written; four columns, "Evidence", "Outcomes", "Feedback" and "Proposed backlog changes", list their entries in the order written as cards. A change card shows its status as written, and a link from evidence to an outcome or from feedback to a change is drawn as a plain line between the two cards. Each column shows how many entries it holds and a caption gives "n evidence, o outcomes, f feedback, c proposed changes". It records what the team wrote down: it never decides that a review took place, that the increment is accepted or that the goal was met, and it has no attendance, no score and no automatic change to a backlog.

graph projection Sprint review

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-review-sheet-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object | object | Allowed |

## Profile verification

- The view option sprint_goal (text) is the goal of the sprint and is drawn in a header band above the columns; the option sprint (text, optional) is a label for the sprint, drawn at the right of the band exactly as written, for example "Sprint 7", and is never computed. A missing sprint goal is the warning DDN-REVIEW-GOAL while drafting and an error in a review.

- Each entry is an element with the role object and x_review.kind: evidence (what the team showed), outcome (what it reports), feedback (what stakeholders said) or change (a backlog change proposed as a result). x_review.note (text) is drawn in small type; x_review.source (text, read on evidence and feedback, who or what the entry came from) and, on a change, x_review.status (proposed, accepted or declined, the author's own words about the change) are drawn exactly as written. Nothing is inferred or computed and no status is ever decided by the drawing. An entry with no kind, or with a kind that is none of the four, is drawn in an extra column "Unsorted" after the four.

- A link is a connect with the relation role assoc, written from evidence to the outcome it supports or from feedback to the change it prompted. assoc is used, as in the daily and PDPC profiles, because it is a plain line that points nowhere: the sheet records what the author wrote and claims no cause and no flow. The link is drawn as a plain line between the two cards. The columns list their entries in the order written; the only derived values are the number of entries in each column ("n entries") and the caption "n evidence, o outcomes, f feedback, c proposed changes". There is deliberately no check for missing feedback and no check that the review happened.

- A missing x_review.kind is the warning DDN-REVIEW-KIND while drafting and an error in a review; a kind that is not evidence, outcome, feedback or change is always the error DDN-REVIEW-KIND. A status on an entry that is not a change, or a status other than proposed, accepted or declined, is the warning DDN-REVIEW-STATUS. A link from anything but evidence to an outcome or from feedback to a change is the error DDN-REVIEW-LINK. An outcome with no evidence linked to it is the warning DDN-REVIEW-EVIDENCE (outcome claimed without linked evidence, because a demo does not by itself count as an accepted increment). Not in version 1: marking the review completed or the increment accepted, a goal-met judgement, attendance, scoring, time arithmetic, several sprints on one page, automatic updates to the backlog profile.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "review.sheet@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the evidence, outcome, feedback and change entries and set each one's kind, note and source; on a change set its status; connect evidence to an outcome and feedback to a change; set the view's sprint goal and sprint label.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- marking the review completed or the increment accepted

- goal-met judgement

- attendance

- scoring

- time arithmetic

- several sprints on one page

- automatic updates to the backlog profile

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/review-sheet-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# force.field@1

Force-field analysis: one change being considered, drawn as a centre box with the forces pushing for it on the left (arrows pointing right, towards the change) and the forces pushing against it on the right (arrows pointing left). Forces are listed with optional notes, evidence and an optional declared score from 1 to 5, an ordinal rating drawn as written (a badge and one of five fixed line weights). The drawing counts the forces on each side and nothing else: it never adds the scores up, never shows a balance and never predicts whether the change will happen.

graph projection Force-field analysis

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-force-field-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each side is an element with the role container and x_force.side: driving (forces for the change, drawn on the left) or restraining (forces against it, drawn on the right). The two sides are always drawn in that place whatever order the containers are written in; a container's own title is not drawn. Each force is an element with the role object written indented under its side, in the order written; x_force.note is a short text drawn under the force's title, x_force.evidence is a text saying where the claim comes from, drawn after the word Evidence, and x_force.score is an integer from 1 to 5 declared by the author. The view option change (text) is drawn in the centre box and the optional view option goal (text) under it. Nothing is inferred.

- A score is an ordinal rating shown as written: a badge "n/5" in the force and an arrow drawn with one of five fixed line weights (a table, not a length or an area). A force with no score, or with a score that is not an integer from 1 to 5, is drawn with the weight of score 1 and no badge. The only derived values are the counts "k forces" under each side heading. There are no totals, no averages, no balance and no verdict: scores are ordinal and are never added.

- A container with no side is a warning while drafting and an error in a review; an unknown side, two containers for the same side and a force in two sides are errors (all DDN-FORCE-SIDE). A force in no side is listed under the picture with the same code (a warning while drafting, an error in a review). No change option is DDN-FORCE-CHANGE (a warning while drafting, an error in a review). A score that is not an integer from 1 to 5 is the error DDN-FORCE-SCORE. A force with no evidence text is the warning DDN-FORCE-EVIDENCE. A side with no forces, or that no container names, is the warning DDN-FORCE-EMPTY. A side where some forces have a valid score and some do not is the warning DDN-FORCE-MIXED, since an unscored force looks weaker. Not in version 1: totals or net scores, weighting, probability or adoption forecasts, several changes on one page, voting, ranking.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "force.field@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the driving and restraining sides and set each one's side; add forces under them and set each one's note, evidence and score; set the view's change and goal.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- totals or net scores

- weighting

- probability or adoption forecasts

- several changes on one page

- voting

- ranking

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/force-field-1.html). Current contract: `ddn-next-1`, utility API 1.0.

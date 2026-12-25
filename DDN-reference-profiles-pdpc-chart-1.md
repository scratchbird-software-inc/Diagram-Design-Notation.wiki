[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# pdpc.chart@1

Process decision program chart: the objective at the top, the planned steps in the order written in a row beneath it joined by small sequence arrows, and under each step the things that could go wrong, and under each of those the countermeasures the team has chosen. A countermeasure may carry the author's own judgement of whether it is feasible, drawn as the traditional O (yes) or X (no). Each step shows how many failures are listed under it, and a caption gives "n steps, f possible failures, c countermeasures". It records what the author listed: it never claims the list is complete and never claims a countermeasure works.

graph projection Process decision program chart

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-pdpc-chart-1)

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

- Each node is an element with the role object and x_pdpc.kind: objective (the one aim, drawn at the top), step (a planned step), failure (something that could go wrong at a step) or countermeasure (what the team has chosen to do about a failure). A node with no kind is a step. x_pdpc.note is a short text drawn under the title. x_pdpc.feasible (yes or no) is read on a countermeasure only: the author's own judgement, drawn as the traditional O (yes) or X (no); absent means no mark. Nothing is inferred and nothing is checked.

- A link is a connect with the relation role assoc, written from the parent to the child: from the objective to a step, from a step to a failure, from a failure to a countermeasure. assoc is used because it is a plain line that points nowhere: the chart records what the author listed and claims no cause and no flow. The steps are ordered by the order they are written, not by their links. The objective stands at the top, the steps in a row beneath it (placed by the tree layout of the standard, direction down) joined left to right by small sequence arrows, the failures stacked under their step and the countermeasures under their failure.

- The only derived values are, for each step, the number of failures written under it, and the caption "n steps, f possible failures, c countermeasures". There is deliberately no completeness claim, no score and no risk ranking, and no check for a step that lists no failure: the profile does not assert that a list is complete, and a countermeasure is never said to work.

- Not exactly one objective is the error DDN-PDPC-OBJECTIVE (two or more always; none is a warning while drafting and an error in a review). A node with the wrong kind of parent (a step under anything but the objective, a failure under anything but a step, a countermeasure under anything but a failure, the objective under anything) or with two parents is the error DDN-PDPC-PARENT. A cycle among the links is the error DDN-PDPC-CYCLE. A failure with no countermeasure is the warning DDN-PDPC-UNCOVERED. A feasible mark on a node that is not a countermeasure, or a value other than yes or no, is the warning DDN-PDPC-FEASIBLE. A node other than the objective with no parent is the warning DDN-PDPC-ORPHAN. Not in version 1: completeness or sufficiency checking, risk scoring (probability and impact), proof that countermeasures work, time scheduling, several objectives on one page, linking countermeasures back into steps.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "pdpc.chart@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the objective, the steps, the failures and the countermeasures and set each one's kind; connect each node to the node above it; on a countermeasure set feasible to yes or no; add a note to any node.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- completeness or sufficiency checking

- risk scoring (probability and impact)

- proof that countermeasures work

- time scheduling

- several objectives on one page

- linking countermeasures back into steps

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/pdpc-chart-1.html). Current contract: `ddn-next-1`, utility API 1.0.

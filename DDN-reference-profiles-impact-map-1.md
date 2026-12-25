[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# impact.map@1

Impact map: one goal at the top; under it the actors who can help or hinder it (who); under each actor the impacts, the changes in behaviour the author intends in that actor (how); and under each impact the deliverables the author plans to support that change (what). A goal may carry a measure, the author's words for how they will know. A deliverable shows its status word and the evidence text the author wrote, both as written. The margin carries the words Goal, Who, How and What. A caption gives "a actors, i impacts, d deliverables (s shipped)". It records the author's intent: a deliverable is never counted as a realised impact, the evidence text is never judged, and nothing is scored, ranked or prioritised.

graph projection Impact map

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-impact-map-1)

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

- There are no view options. Each node is an element with the role object and x_impact.kind: goal (the one goal at the top), actor (a person or group who can help or hinder the goal), impact (a change in behaviour the author intends in an actor) or deliverable (something the author plans to build or do to support an impact). x_impact.owner (text as written) and x_impact.note (text) may be set on any node. A goal may set x_impact.measure (text as written: how the author will know). A deliverable may set x_impact.status (idea, planned, building or shipped, the author's words, shown as written) and x_impact.evidence (free text as written, for example "A/B test 12", cited for whether the intended change was observed and never judged). A node with no kind, or an unknown kind, is drawn plain with no kind name. Elements with the role note stand to the right.

- A link is a connect with the relation role assoc, written from the parent to the child: goal to actor, actor to impact, impact to deliverable. Each node has one parent. assoc is used (as in the opportunity solution tree) because it is a plain line that points nowhere: the map records what the author intends and claims no cause. The map is drawn top to bottom with the goal at the top, one row for each step down, the children of a node in the order their links are written, each parent centred over its children, and the words Goal, Who, How and What in the left margin level with their rows.

- The derived values are the counts of the caption "a actors, i impacts, d deliverables (s shipped)" (s is the number of deliverables whose status is written exactly shipped). There is no realised-impact count, no coverage percentage and no score. A deliverable is never counted as a realised impact, and no mark says that an impact was realised. Every authored text (titles, owners, notes, measures, statuses and evidence) is drawn: a card grows to hold it.

- DDN-IMPACT-KIND: an unknown kind is always an error; a missing kind is a warning while drafting and an error in a review. DDN-IMPACT-GOAL: not exactly one goal is a warning while drafting and an error in a review. DDN-IMPACT-PARENT (error): a node under a wrong kind of parent (an actor under anything but the goal, an impact under anything but an actor, a deliverable under anything but an impact, a goal under anything) or with two parents. DDN-IMPACT-CYCLE (error): the links go round in a circle. DDN-IMPACT-STATUS (warning): a status on a node that is not a deliverable, or a status other than idea, planned, building or shipped. DDN-IMPACT-MEASURE (warning): a goal with no measure. DDN-IMPACT-EVIDENCE (warning): a deliverable whose status is shipped and that has no evidence text; the message says it is shipped with no recorded evidence of the intended change and does not claim the impact was or was not realised. DDN-IMPACT-EMPTY (warning): an actor with no impact, or an impact with no deliverable. DDN-IMPACT-ORPHAN (warning): a node with no parent that is not the goal. There is deliberately no diagnostic about how many actors, impacts or deliverables there are. Not in version 1: any automatic claim that an impact was realised, scoring, prioritisation, estimates, dates, several goals on one page, links across branches.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "impact.map@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the goal, actors, impacts and deliverables and set each one's kind and owner; connect each node to the node above it; on the goal set the measure; on a deliverable set status and evidence.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- any automatic claim that an impact was realised

- scoring or prioritisation

- estimates

- dates

- several goals on one page

- links across branches

- counting a deliverable as a realised impact

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/impact-map-1.html). Current contract: `ddn-next-1`, utility API 1.0.

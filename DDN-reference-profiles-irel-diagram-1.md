[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# irel.diagram@1

Interrelationship diagram: a set of issues drawn as boxes placed round a circle, in the order they are written, starting at the top and going clockwise, with an arrow for each influence the author declared (A to B means the author says A influences B). Each box carries two badges, "out n" and "in m", the number of arrows leaving and arriving. A caption gives the number of issues and of influences. It shows what the author said influences what: it never works out causes, it never ranks the issues and the counts are not evidence of cause.

graph projection Interrelationship diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-irel-diagram-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`sysml.trace`](DDN-reference-roles-relation-sysml-trace)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.trace` | object | object | Allowed |

## Profile verification

- Each issue is an element with the role object, drawn as a box on the circle in the order written; x_irel.note is a short text drawn under its title. Each influence is a connect with the relation role sysml.trace, written from the issue that influences to the issue that is influenced, with an optional label drawn on the arrow and an optional x_irel.note read into the arrow's description. sysml.trace is used because it is an existing directed link between any two elements that claims nothing stronger than "is connected to", with the arrowhead at the target; DDN has no relation role named influences, and none is added. In this profile the profile rule gives the direction its meaning: A to B says the author declares that A influences B. Nothing is inferred.

- The issues are placed on a circle (the radius follows from the number of issues and the box size), starting at the top and going clockwise. Each arrow is a straight line between the edges of the two boxes with the arrowhead at the influenced issue; when the same two issues have an influence each way, the two arrows are drawn as two separate arcs. Each box carries the badges "out n" and "in m". Every issue is drawn alike: nothing is coloured, ranked or marked as a cause, a driver, an effect or an outcome.

- The only derived values are, for each issue, the number of influences leaving it (out) and arriving at it (in), and the caption "n issues, m influences". A repeated influence counts once. The counts are what the author wrote; they are not evidence of cause and nothing is concluded from them.

- An influence from an issue to itself is the error DDN-IREL-SELF (it is not drawn and not counted). The same influence written twice is the warning DDN-IREL-DUPLICATE. An issue with no influence at all, in a diagram of two or more issues, is the warning DDN-IREL-ORPHAN. Fewer than two issues is the warning DDN-IREL-SMALL. More than twelve issues is the warning DDN-IREL-LARGE, because a circle of more than twelve boxes is hard to read. Not in version 1: classifying issues from the counts, weights or strengths on influences, ranking, causal inference, several diagrams on one page, other layouts.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "irel.diagram@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the issues and connect each influencing issue to the issue it influences; add a label to an influence and a note to an issue or an influence.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- classifying issues as drivers or outcomes from the counts

- weights or strengths on influences

- ranking

- causal inference

- several diagrams on one page

- other layouts

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/irel-diagram-1.html). Current contract: `ddn-next-1`, utility API 1.0.

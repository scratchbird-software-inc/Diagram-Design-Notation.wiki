[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# smap.map@1

Strategy map: objectives placed in named perspectives, which are horizontal bands stacked top to bottom in the order written and labelled on the left, joined by arrows that are the author's own causal hypotheses ("we believe achieving A helps achieve B"). A fixed note says that the arrows show the author's hypotheses, not proven causes. A caption gives "p perspectives, o objectives, h hypotheses". It shows what the author believes: a drawn arrow is never evidence of causation, and nothing tests, measures, scores or ranks a hypothesis.

graph projection Strategy map

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-smap-map-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`sysml.trace`](DDN-reference-roles-relation-sysml-trace)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.trace` | object | object | Allowed |

## Profile verification

- Each perspective is an element with the role container, drawn as a horizontal band labelled on the left; the bands are stacked top to bottom in the order written. Each objective is an element with the role object, written indented under the perspective that holds it, so it is a member of that perspective, and drawn as a box inside the band, left to right in the order written (at most four to a row; a fifth starts a second row). x_smap.kind is perspective on a perspective and objective on an objective; x_smap.owner and x_smap.note on an objective are drawn under its title. The roles container and object are used because they already mean "a group that holds things" and "a plain box"; DDN has no role named perspective or objective, and none is added.

- Each hypothesis is a connect with the relation role sysml.trace, written from the objective believed to help to the objective it helps (A to B says the author believes achieving A helps achieve B), drawn as a straight arrow between the edges of the two boxes with the arrowhead at B; arrows may cross each other and may run through other boxes (the boxes are drawn on top). sysml.trace is used because it is an existing directed link between any two elements that claims nothing stronger than "is connected to"; DDN has no relation role named hypothesis or causes, and none is added. x_smap.hypothesis is the belief in words, listed in full under the picture as a numbered line (n. from objective to to objective: text, then the strength in brackets), where n is the number in the small badge on the arrow, so no text is ever left out; x_smap.strength is the author's own word for how strong the belief is, as written, never computed, coloured or compared. A hypothesis may run in any direction between perspectives: up, down or sideways.

- The drawing carries the fixed note "Arrows show the author's hypotheses, not proven causes" under the title. The only derived values are the caption "p perspectives, o objectives, h hypotheses" (a repeated hypothesis counts once). There is no count of causes or effects for an objective, no score, no critical path and no strength arithmetic.

- An objective of the wrong or unknown kind, or outside a perspective, is an error: DDN-SMAP-KIND (an unknown kind is always an error, a missing kind is a warning while drafting and an error in a review) and DDN-SMAP-PERSPECTIVE (an objective in no perspective is drawn under the map in a band marked "No perspective"; an objective of kind perspective or a perspective of kind objective). A hypothesis from an objective to itself is the error DDN-SMAP-SELF (not drawn, not counted). The same hypothesis written twice in the same direction is the warning DDN-SMAP-DUPLICATE. A hypothesis with no text is DDN-SMAP-HYPOTHESIS (a warning while drafting, an error in a review), because a bare arrow could be read as proven. A perspective with no objective is the warning DDN-SMAP-EMPTY. An objective with no hypothesis in or out, when there are two or more objectives, is the warning DDN-SMAP-ORPHAN. No rule judges the direction of a hypothesis and no rule checks that a hypothesis is true. Not in version 1: any test or measure of a hypothesis, weights, automatic perspective names (the four perspectives of the Balanced Scorecard are not built in), critical paths, rollups, time, several maps on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "smap.map@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the perspectives and the objectives inside them; connect each objective to the objective it is believed to help; write the hypothesis and its strength on the link; set the owner and note of an objective.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- any test or measure of a hypothesis

- weights

- automatic perspective names

- critical paths

- rollups

- time

- several maps on one page

- treating drawn cause links as demonstrated causation

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/smap-map-1.html). Current contract: `ddn-next-1`, utility API 1.0.

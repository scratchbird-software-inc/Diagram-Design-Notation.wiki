[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# okr.tree@1

OKR tree: the objectives in a row under one band that names the review period, under each objective its measurable key results, and under each key result the initiatives that serve it, with the owners the author wrote. Each key result may carry the author's start, current and target numbers and a unit; when all three are present and the target differs from the start, one explicit formula is drawn under it, progress by the linear formula (current minus start) divided by (target minus start), as a whole-number percentage, with no clamping. A caption gives "o objectives, r key results, i initiatives". It records what the author wrote: it never scores strategic merit, never rolls key results up into an objective, and uses no universal OKR scoring convention.

graph projection OKR tree

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-okr-tree-1)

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

- The view option period (text, optional) is the review period as written, for example "2026 Q1", drawn in a band above the objectives. It is never parsed, never turned into dates and never computed. There is no other view option. The view title is the normal view title.

- Each node is an element with the role object and x_okr.kind: objective (what the team wants to achieve), result (a measurable key result under an objective) or initiative (work that serves a key result). x_okr.owner (text as written) and x_okr.note (text) may be set on any node. A result may set x_okr.start, x_okr.current and x_okr.target (numbers, the author's own) and x_okr.unit (text as written). An initiative may set x_okr.status (free text as written). A node with no kind, or an unknown kind, is drawn as a result and is reported by DDN-OKR-KIND. Elements with the role note stand to the right.

- A link is a connect with the relation role assoc, written from the parent to the child: from an objective to a result, from a result to an initiative. An initiative may also hang directly under an objective. assoc is used because it is a plain line that points nowhere: the tree records what the author wrote and claims no cause. The objectives stand in a row in the order written under the period band, and under each objective its results and initiatives are stacked in the order written, each result followed by its initiatives.

- The one computed value is the progress of a key result, by the linear formula: progress = (current - start) / (target - start), shown as a whole-number percentage (the ratio times 100, rounded half up). The formula is written once, applies to every key result and has no alternative in version 1. It is drawn only when start, current and target are all finite numbers and the target differs from the start; values below 0 or above 100 are drawn as they come, with no clamping. The other derived value is the caption "o objectives, r key results, i initiatives". There is no objective score, no average, no traffic-light colour and no pass or fail.

- A kind that is not objective, result or initiative is the error DDN-OKR-KIND (a missing kind is a warning while drafting and an error in a review). A node with the wrong kind of parent (a result under anything but an objective, an initiative under anything but a result or an objective, an objective under anything) or with two parents is the error DDN-OKR-PARENT. A cycle among the links is the error DDN-OKR-CYCLE. A start, current or target that is present but not a finite number is the error DDN-OKR-NUMBER. A target equal to the start is the error DDN-OKR-TARGET (the formula would divide by zero). A key result with no target is the warning DDN-OKR-MEASURE. An objective with no owner is the warning DDN-OKR-OWNER. A result or initiative with no parent is the warning DDN-OKR-ORPHAN. A view with no period is the warning DDN-OKR-PERIOD while drafting and an error in a review. There is deliberately no diagnostic about quality, ambition or how many key results an objective has. Not in version 1: scoring conventions (0.0 to 1.0, traffic lights), roll-ups, weights, alternative formulas, dates parsed from the period, objectives cascading between teams, confidence ratings.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "okr.tree@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the objectives, key results and initiatives and set each one's kind and owner; connect each node to the node above it; on a key result set start, current, target and unit; on an initiative set status; set the view's period.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- scoring conventions (0.0 to 1.0, traffic lights)

- roll-ups of key results into an objective

- weights

- alternative progress formulas

- dates parsed from the period

- objectives cascading between teams

- confidence ratings

- judging the merit of an objective

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/okr-tree-1.html). Current contract: `ddn-next-1`, utility API 1.0.

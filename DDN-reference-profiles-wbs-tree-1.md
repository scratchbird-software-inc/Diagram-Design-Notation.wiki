[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# wbs.tree@1

Deliverable-oriented single-root decomposition tree of analysis.task nodes; top-down native tree layout.

graph projection Work breakdown structure

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-wbs-tree-1)

## Primary palette

[`analysis.task`](DDN-reference-roles-analysis-task)

## Relationship roles

[`analysis.decomposes`](DDN-reference-roles-relation-analysis-decomposes)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `analysis.decomposes` | analysis.task | analysis.task | Not allowed |

## Profile verification

- Exactly one decomposition root, no cycle and no child with multiple parents.

- Tree layout does not calculate effort, cost or scheduling from the hierarchy.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "wbs.tree@1",
  "layout.algorithm": "tree",
  "layout.direction": "down"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create deliverable/task; add child or reparent a subtree; retain task identity across other views.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- effort/cost rollups

- Gantt conversion

- resource assignment

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/wbs-tree-1.html). Current contract: `ddn-next-1`, utility API 1.0.

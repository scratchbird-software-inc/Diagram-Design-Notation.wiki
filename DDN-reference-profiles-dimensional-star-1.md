[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# dimensional.star@1

Dimensional model (star and snowflake schema): facts in the centre of a star with their dimensions around them, snowflaked dimensions further out, fact measures and grain, dimension hierarchy levels drawn as a level tree inside the dimension box, and crow's-foot marks (many at the fact, one at the dimension) by default. Display only: no modelling policy is checked.

graph projection Dimensional model (star / snowflake schema)

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-dimensional-star-1)

## Primary palette

[`fact`](DDN-reference-roles-fact) [`dimension`](DDN-reference-roles-dimension) [`bridge`](DDN-reference-roles-bridge)

Additional context roles

[`field`](DDN-reference-roles-field) [`metric`](DDN-reference-roles-metric) [`aggregate`](DDN-reference-roles-aggregate) [`cube`](DDN-reference-roles-cube) [`materialized_view`](DDN-reference-roles-materialized-view) [`semantic_model`](DDN-reference-roles-semantic-model)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`part`](DDN-reference-roles-relation-part) [`ref`](DDN-reference-roles-relation-ref)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | fact, dimension, bridge, field, metric, aggregate, cube, materialized_view, semantic_model | fact, dimension, bridge, field, metric, aggregate, cube, materialized_view, semantic_model | Allowed |
| `part` | field | field | Allowed |
| `ref` | fact, dimension, bridge, field | fact, dimension, bridge, field | Allowed |

## Profile verification

- Facts, dimensions and bridges are boxes. A fact lists its grain (x_dim.grain) under the title, then its measures, then its keys; a semi-additive or non-additive measure carries a "semi" or "non" tag.

- ref runs from a fact to a dimension, from a dimension to a snowflaked dimension, or through a bridge. Without explicit marks a ref is drawn many at the source and one at the target; explicit source_mark/target_mark win. A connector title names a role-playing dimension.

- part runs from a hierarchy level field to the coarser level field it rolls up to, inside one dimension. Such connectors are drawn as the dimension's level tree inside its box, fine to coarse; branching hierarchies are allowed.

- A part connector between fields of different dimensions, or levels that form a cycle, produce warning DDN-DIM-LEVEL and are drawn as ordinary arrows.

- The default layout is star. Nothing about model quality is checked (grain, time keys, measures).

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "dimensional.star@1",
  "layout.algorithm": "star"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create facts, dimensions and bridges with fields; mark fields as measure, key, level, attribute or degenerate; connect facts to dimensions with ref and levels with part.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- modelling policy (required time dimension, grain rules, measure presence)

- query, aggregation or SQL generation

- the full Dimensional Fact Model attribute-circle drawing (a possible later profile)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/dimensional-star-1.html). Current contract: `ddn-next-1`, utility API 1.0.

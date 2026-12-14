[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# quadrant.chart@1

Quadrant chart: a square plot divided by two axes into four named quadrants, with items placed by two scores (x and y, 0 to 1). Display only: scores are authored, never computed.

graph projection Quadrant chart (2x2 matrix)

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-quadrant-chart-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object | object | Not allowed |

## Profile verification

- Items are drawn as dots in a square plot at x_quadrant.x (left to right) and x_quadrant.y (bottom to top), each 0 to 1. An item without both is listed under the plot and gives warning DDN-QUADRANT-POSITION.

- Projection options x_low, x_high, y_low and y_high label the axis ends; q1 to q4 name the quadrants (q1 top right, q2 top left, q3 bottom left, q4 bottom right).

- assoc connectors are optional arrows between items. Notes are drawn beside the plot.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "quadrant.chart@1",
  "layout.routing": "straight"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create items and set their two scores; name the axes and the quadrants in the view options.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- computing scores from data

- more than two axes

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/quadrant-chart-1.html). Current contract: `ddn-next-1`, utility API 1.0.

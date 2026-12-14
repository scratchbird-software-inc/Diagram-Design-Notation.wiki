[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# block.grid@1

Block diagram on a column grid: blocks fill the columns in source order and wrap to new rows, a block may span columns, a group block holds its own grid, and arrows join blocks. Display only.

graph projection Block diagram (column grid)

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-block-grid-1)

## Primary palette

[`object`](DDN-reference-roles-object) [`container`](DDN-reference-roles-container)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object, container | object, container | Not allowed |

## Profile verification

- Blocks (object) and group blocks (container) fill a grid of layout.columns columns (default 3) in source order, wrapping to new rows. x_grid.span (default 1) makes a block span columns; a span wider than its grid is drawn full width with warning DDN-GRID-SPAN.

- A group block draws its members inside a titled frame on its own grid of x_grid.columns columns (default: its number of members, at most 3). In source, an element indented under a group block is its member; a member without as is a block. A block in two group blocks gives error DDN-GRID-PARENT.

- assoc connectors are arrows between blocks (drawn with an arrowhead at the target), routed around other blocks. Notes are drawn beside the grid.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "block.grid@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create blocks and group blocks; set spans and group columns; connect blocks with arrows.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- explicit cell positions

- empty cells

- block shapes other than boxes

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/block-grid-1.html). Current contract: `ddn-next-1`, utility API 1.0.

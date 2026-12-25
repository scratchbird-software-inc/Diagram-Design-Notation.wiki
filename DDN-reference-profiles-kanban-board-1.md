[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# kanban.board@1

Kanban board: columns left to right, one per workflow state, each with a title, a card count and an optional work-in-progress (WIP) limit; cards stack in their column in the order written; a blocked card is marked. Display only: no card moves, no history, no policy is enforced.

graph projection Kanban board

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-kanban-board-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each column (container) is a workflow state, drawn left to right in source order with its title and a count of its cards. x_kanban.kind is start, active (the default) or done; a done column has a check mark. x_kanban.wip is the column's work-in-progress limit (at least 1).

- In source, an element indented under a column is a card in it (a card written without as is a card); cards stack in the order written. A card (object) shows its title and, from x_kanban, its owner and size; x_kanban.blocked draws a red stripe and the word "blocked". A card in two columns gives error DDN-KANBAN-COLUMN.

- A column with more cards than its WIP limit draws its count as "cards / limit" in the warning style and gives warning DDN-KANBAN-WIP. A card at the top level is in no column: it is listed under the board, marked "(no column)", and gives warning DDN-KANBAN-NOCOLUMN. Notes are drawn beside the board.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "kanban.board@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create columns and cards; set each column's kind and WIP limit and each card's owner, size and blocked marker.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- transition history

- swim lanes

- card dependencies

- moving cards or enforcing WIP policies

- claiming a board alone implements all Kanban practice

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/kanban-board-1.html). Current contract: `ddn-next-1`, utility API 1.0.

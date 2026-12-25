[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# backlog.list@1

Product backlog: an ordered list of the items the team may build, under the product goal. The items are drawn in the order written, which is their priority order, each with a rank number, a size as written, a mark for whether the author judges it ready, an owner as written, a refinement note and a pointer to evidence. Items the author selected into a sprint are drawn together under that sprint's name, with an optional sprint goal in the header; the rest stand under "Backlog". Each group shows how many items it holds. It records what the team wrote: it never assigns people, never decides what fits in a sprint and adds up nothing.

graph projection Product backlog

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-backlog-list-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view option product_goal (text) is the goal of the product and is drawn in a header band above the items; the option sprint_goal (text, optional) is drawn under it. A missing product goal is the warning DDN-BACKLOG-GOAL while drafting and an error in a review.

- Each item is an element with the role object, written in priority order: the order written is the priority order, and an item's rank is its position in that order, counted from 1. x_backlog.size is free text drawn as a badge exactly as written (points, T-shirt sizes or anything else: the profile mandates no scale and adds nothing up). x_backlog.ready is yes or no, the author's own judgement, drawn as a tick (yes) or an open circle (no); absent means no mark. x_backlog.sprint is the text name of the sprint the item is selected into; x_backlog.owner, x_backlog.note and x_backlog.evidence are text drawn as written. Nothing is inferred and nobody is assigned.

- Items with the same sprint name are drawn together under a heading that carries the name, the sprints in the order their names first appear in the written items, followed by the items with no sprint under the heading "Backlog". Each heading shows "n items". Rank numbers are the written positions, so they do not restart in a group. Derived values: only the number of items in each group. There is no capacity, velocity, forecast or total.

- An empty backlog is the warning DDN-BACKLOG-EMPTY. An item selected into a sprint whose ready is not yes (including no ready at all) is the warning DDN-BACKLOG-READY: selecting an item that is not ready. A ready that is neither yes nor no is the warning DDN-BACKLOG-VALUE (it draws no mark). Two items with the same title (after trimming) are the warning DDN-BACKLOG-DUPLICATE. Not in version 1: sprint capacity or velocity arithmetic, a scope freeze, automatic assignment, estimation scales, dependencies between items, burn charts, several products on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "backlog.list@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the items in priority order and set each one's size, ready, sprint, owner, note and evidence; set the view's product goal and sprint goal.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- sprint capacity or velocity arithmetic

- a sprint scope freeze

- automatic assignment of people

- a mandated estimation scale

- dependencies between items

- burn charts

- several products on one page

- fulfilling the Product Owner role

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/backlog-list-1.html). Current contract: `ddn-next-1`, utility API 1.0.

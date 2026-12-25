[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# daily.board@1

Daily progress inspection: one day's view of the sprint goal, the work in progress, the impediments and the updates the team chose to record. A header band carries the sprint goal and the day as written; three columns, "Work in progress", "Impediments" and "Updates", list their entries in the order written as cards. An impediment card shows an open or resolved mark, and a link from an impediment to the work item it blocks is drawn as a plain line between the two cards. Each column shows how many entries it holds and a caption gives "n work items, i impediments (o open), u updates". It is an inspection of progress towards the sprint goal, not a status report: it has no "yesterday, today, blockers" form, no attendance, no velocity or burndown and no score, and it never assigns work.

graph projection Daily progress inspection

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-daily-board-1)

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

- The view option sprint_goal (text) is the goal of the sprint and is drawn in a header band above the columns; the option day (text, optional) is drawn at the right of the band exactly as written, for example "Day 4 of 10", and is never computed. A missing sprint goal is the warning DDN-DAILY-GOAL while drafting and an error in a review.

- Each entry is an element with the role object and x_daily.kind: work (a work item), impediment (something in the way) or update (something the team chose to record). x_daily.state (free text, read on a work item, for example "in progress"), x_daily.owner (text), x_daily.note (text) and, on an impediment, x_daily.raised (text, for example a date) and x_daily.status (open or resolved) are drawn exactly as written. Nothing is inferred, nothing is computed from day or raised and nobody is assigned. An entry with no kind, or with a kind that is none of the three, is drawn in an extra column "Unsorted" after the three.

- A link is a connect with the relation role assoc, written from an impediment to the work item it blocks. assoc is used, as in the other tree profiles, because it is a plain line that points nowhere: the board records what the author wrote and claims no cause and no flow. The link is drawn as a plain line between the two cards. The columns list their entries in the order written; the only derived values are the number of entries in each column ("n entries") and the caption "n work items, i impediments (o open), u updates". There is deliberately no check for a board with no impediment, no update or no owner, and no attendance of any kind.

- A missing x_daily.kind is the warning DDN-DAILY-KIND while drafting and an error in a review; a kind that is not work, impediment or update is always the error DDN-DAILY-KIND. A status on an entry that is not an impediment, or a status other than open or resolved, is the warning DDN-DAILY-STATUS. A link whose start is not an impediment or whose end is not a work item is the error DDN-DAILY-LINK. An open impediment with no raised text is the warning DDN-DAILY-STALE. Not in version 1: a mandatory three-question format, attendance assessment, burndown or velocity, time arithmetic from day or raised, assignment of work, several sprints on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "daily.board@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the work items, impediments and updates and set each one's kind, state, owner and note; on an impediment set raised and status; connect an impediment to the work item it blocks; set the view's sprint goal and day.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- a mandatory three-question status report

- attendance assessment

- burndown or velocity

- time arithmetic from day or raised

- assignment of work

- several sprints on one page

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/daily-board-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# resource.load@1

Resource load: a picture of who is booked when and where people are over-booked, computed only from what the author declared. Resources have a capacity per time bucket; assignments under a resource have dates and an amount; each bucket shows its load and a warning when the load is over capacity. Nothing is levelled, optimised or inferred.

graph projection Resource load

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-resource-load-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each resource is a container with x_load.capacity (a number of units per bucket, required; for example 40 hours a week, or 100 for percent) and an optional x_load.unit label. Resources are drawn one row each in the order written. An element indented under a resource is an assignment of it (written without as, it is an object); the same assignment under two resources, or at the top level, is the error DDN-LOAD-DATES.

- Each assignment (object) has x_load.from and x_load.to (dates, YYYY-MM-DD, both days included) and x_load.amount (units per bucket while active). The view options are bucket (day, week starting Monday, or month; default week), range_start and range_end (dates; default the earliest from and the latest to). A bucket of a resource has a load: the sum of the amounts of every assignment that overlaps the bucket. An assignment counts fully in every bucket it touches; nothing is pro-rated.

- A load above capacity is the warning DDN-LOAD-OVER (it names the resource and the bucket) and is drawn in a red-outlined pill; a load within capacity is plain; a load of zero is muted. An unreal date, a to before the from, a capacity or amount that is not a number, an unknown bucket, a range ending before it starts, or more than 60 buckets is the error DDN-LOAD-DATES; so is something that is only missing (a capacity, a from, a to, an amount, or the resource of an assignment) in a review, while as a draft it is a warning. An assignment partly or wholly outside the stated range is clipped to it: the warning DDN-LOAD-RANGE.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "resource.load@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create resources and assignments; set each resource's capacity and unit and each assignment's from, to and amount; set the view's bucket and range.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- automatic optimal staffing

- resource levelling

- people-performance inference

- skills matching

- calendars and holidays

- pro-rata of partly covered buckets

- costs

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/resource-load-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# flow.metrics@1

Flow metrics: one page that shows how work is flowing, computed only from the dates the author wrote. Work in progress, throughput, average cycle time and the oldest item still in progress, as of a declared observation cutoff, and a bar for each item. Nothing is guessed: no forecast, no queue time, no reopened items.

graph projection Flow metrics

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-flow-metrics-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view option cutoff (a date, YYYY-MM-DD) is the observation cutoff and is required: every figure is as of that day (DDN-FLOW-CUTOFF when it is missing: an error in a review, a warning while the file is a draft). The option window_start is the first day of the throughput window; by default it is the earliest arrival (or, with no arrivals, the earliest date written).

- Each work item is an element (object) with x_flow arrived, started and finished (dates, each optional) and an optional class. Status is derived: waiting (arrived, not started), in progress (started, not finished), done (finished). A finished date without a started date, a finish before the start, two finish dates, or a date that is not a real calendar date gives error DDN-FLOW-DATES. An item with a date after the cutoff is ignored (not counted, not drawn) with warning DDN-FLOW-AFTERCUTOFF.

- Four tiles: WIP (items in progress at the cutoff), Throughput (items finished in the window, with the window length in days), Average cycle time (finished minus started, in whole days, over items finished in the window, one decimal, half up; n/a with none) and Oldest age (cutoff minus started, in days, of the oldest item in progress, with its title). Below them is one bar per item in the order written on a shared day axis; the colour follows class.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "flow.metrics@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create work items; set each item's arrived, started and finished dates and class; set the view's cutoff and window start.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- forecast guarantees

- guessing reopened-item semantics or queue time

- reopened items

- percentile and cumulative-flow charts

- weekend and holiday calendars

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/flow-metrics-1.html). Current contract: `ddn-next-1`, utility API 1.0.

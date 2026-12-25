[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# mon.board@1

Monitoring snapshot (initial pack): a read-only display of what a set of named sources reported at one moment. A header band holds the name of the snapshot, the moment it represents (as written), the stale limit when one is written and a note. A sources table follows with the columns Source (the identity as written and, in a smaller line, the reading's own time as written), Value (the number and its unit), Gauge (a horizontal bar from the minimum to the maximum with a tick and a label for each threshold and a marker for the value; the state as a white chip with a coloured outline and dot for each word ok, warning or critical), Age (the number of minutes and the chip fresh or stale) and Note. An events table follows with the columns Time, Severity (a chip for info, warning or critical), Source and Event. A section with no entries is drawn with its heading and the words none written. A caption gives the counts. It records the numbers and texts the author supplies: it ingests nothing, stores no time series, takes no action and never says that a system is healthy or broken beyond the fixed comparison words.

graph projection Monitoring and event management

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-mon-board-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are mon_board (text: the name of the snapshot exactly as written; required), mon_asof (text as written: the moment the snapshot represents, never parsed; required), mon_stale (a finite number above 0: minutes; optional; when absent no freshness word is drawn) and mon_note (text; optional). All four are prefixed so that they cannot be mistaken for another profile's options. A source is an element with the role object and x_mon.kind source (a missing kind is accepted as a source; any other word except event is an error). Its title is the identity of the source as written. x_mon.value (a finite number: the reading), x_mon.unit (text as written), x_mon.age (a finite number of minutes, not negative: how old the reading was at the snapshot), x_mon.observed (text as written, never parsed: the reading's own time), x_mon.warn and x_mon.crit (finite numbers: thresholds), x_mon.bad (above or below: which side of a threshold is bad; default above), x_mon.min and x_mon.max (finite numbers: the gauge range) and x_mon.note (text). An event is an element with the role object and x_mon.kind event: its title is the event message, x_mon.time (text as written), x_mon.source (text matched to a source title ignoring capital letters and spaces at both ends; optional), x_mon.severity (info, warning or critical; missing is allowed and drawn blank) and x_mon.note. Rows stand in the order written. State: for a source with a value, a usable bad word and at least one threshold, the numbers are first rounded to 12 significant digits; with bad above the state is critical when value >= crit (crit written), else warning when value >= warn (warn written), else ok; with bad below it is critical when value <= crit, else warning when value <= warn, else ok; a value exactly on a threshold is therefore the worse state; a source with no value or no threshold has no state word. Freshness: stale when mon_stale and age are both usable and age > mon_stale, fresh when both are usable and age <= mon_stale, no word otherwise. Gauge range: min defaults to 0 and max to the nice maximum of the largest of 0, value, warn and crit (the rule of the burndown axis: the smallest step of 1, 2 or 5 times a power of ten for which at most 5 steps reach the number, times the number of steps); a range whose min is not less than its max is an error and has no gauge; a value outside the range is drawn at the end of the bar with the words off scale; a threshold outside the range has no tick and its label says (off scale). Numbers are shown with at most 4 decimals and trailing zeros removed. The caption is n sources followed by a colon and the counts of ok, warning, critical and stale (zero counts left out), then a semicolon and e events (a part that does not apply is left out). There is no health score, no average, no trend, no forecast and no alert. An element with a kind that is neither source nor event is listed under a last heading and counted nowhere. Every authored text is drawn; nothing is cut.

- DDN-MON-BOARD: no mon_board or no mon_asof is a warning while drafting and an error in a review. DDN-MON-KIND (error): a kind that is not source or event. DDN-MON-VALUE (error): a value, age, warn, crit, min, max or mon_stale that is not a finite number, a negative age or a mon_stale that is not above 0; (warning): a source with no value. DDN-MON-THRESHOLD (error): with bad above a warn greater than crit, with bad below a warn less than crit, when both are written; a bad word that is not above or below (no state is drawn then). DDN-MON-RANGE (error): min not less than max (written, or defaulted). DDN-MON-SEVERITY (error): a severity that is not info, warning or critical. DDN-MON-SOURCE (warning): an event whose source matches no source title. DDN-MON-DUPLICATE (warning): two sources with the same title ignoring capital letters and spaces at both ends. DDN-MON-EMPTY (warning): no source and no event. No diagnostic is made about how many sources or events there are, and none claims that anything is healthy. Not in version 1: ingestion of live data, time series or history, trends and forecasts, rates and aggregation functions, alert routing, automatic remedies, parsing of timestamps, anomaly detection, service-level or error-budget arithmetic.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "mon.board@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the snapshot in the view as mon_board and the moment it represents as mon_asof; add mon_stale (minutes) and mon_note if they apply; create one object for each source in the order you want it shown, with its value, unit, age, observed, warn, crit and (if lower is worse) bad below; create one object with kind event for each event with its time, source and severity.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- ingestion of live data

- time series or history

- trends and forecasts

- rates and aggregation functions

- alert routing

- automatic remedies

- parsing of timestamps

- anomaly detection

- service-level or error-budget arithmetic

- a health score

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/mon-board-1.html). Current contract: `ddn-next-1`, utility API 1.0.

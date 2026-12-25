[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# scen.board@1

Scenario board: one baseline and several named scenarios side by side as columns. Rows are the assumptions that change between them and the measures the author supplies for each, with a linked narrative per scenario. The only computed values are the plain differences between each scenario's supplied measure and the baseline's supplied measure, and a caption "n scenarios, a assumptions, m measures". It never assigns probabilities, never forecasts and never says a scenario is true or likely.

graph projection Scenario exploration

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-scen-board-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each column is an element with the role container and x_scen.kind baseline or scenario, drawn left to right in the order written with a header (its name and the tag "Baseline" or "Scenario"). The baseline is written first. Each assumption, measure and narrative is an element with the role object, written indented under the column it belongs to, so it is a member of that column (the same way a Kanban card is in its column). x_scen.kind on an object is assumption, measure or narrative. The roles container and object are used because they already mean "a group that holds things" and "a plain box"; DDN has no role named scenario or assumption, and none is added. x_scen.note and x_scen.owner on a column or an entry are drawn as small text in its cell.

- An assumption has x_scen.label (the row key; the element title when absent) and x_scen.value (text as written). A measure has x_scen.label, x_scen.value (a finite number) and an optional x_scen.unit. A narrative has x_scen.text (the story in words, drawn wrapped, not parsed; the element title when absent). Rows are the labels in order of first appearance, one group each for Assumptions, Measures and Narratives, each group with a heading; the same label in different columns lines up on one row, and a cell with no entry shows "-". The same label twice in one column gives one more row (the second occurrence lines up with the second occurrence in the other columns). All text is drawn: cells wrap and rows grow.

- The only computed values are, for each scenario column and each measure row, the difference scenario minus baseline (written with an explicit sign, at most 4 decimals with trailing zeros removed, 0 when it is zero, "-" when either side is absent), and the caption "n scenarios, a assumptions, m measures". When the unit of the scenario's measure differs from the baseline's the difference is still drawn but marked "?". There are no percentages, no ranking, no probabilities and no "best scenario" marker; nothing says that a scenario is true or likely.

- No baseline, or more than one, is DDN-SCEN-BASELINE (a warning while drafting, an error in a review). An unknown kind is always the error DDN-SCEN-KIND; a missing kind is a warning while drafting and an error in a review. An assumption, measure or narrative outside a column, or a column inside another, or a known kind in the wrong place, is the error DDN-SCEN-PARENT. A measure value that is not a finite number is the error DDN-SCEN-NUMBER. A measure whose unit differs between columns is the warning DDN-SCEN-UNIT. The same label twice in one column and kind is the warning DDN-SCEN-DUPLICATE. A scenario with no narrative is the warning DDN-SCEN-NARRATIVE. A scenario whose assumptions all equal the baseline's is the warning DDN-SCEN-CHANGE. No rule judges probability, plausibility or the number of scenarios. Not in version 1: probabilities, probabilistic forecasts, models that compute a measure from assumptions, percentages, ranking, charts, scenario trees, time axes, links between scenarios.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "scen.board@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the baseline and the scenarios as columns; write the assumptions, measures and narrative of each inside it; set the label, value and unit of each entry.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- probabilities

- probabilistic forecasts

- models that compute a measure from assumptions

- percentages

- ranking

- charts

- scenario trees

- time axes

- links between scenarios

- scenario truth claims

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/scen-board-1.html). Current contract: `ddn-next-1`, utility API 1.0.

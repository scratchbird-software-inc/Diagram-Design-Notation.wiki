[Reference](DDN-reference)  / [Roles](DDN-reference-roles)

Element role

# Note / explanation

A plain comment attached to part of the diagram to explain it; it changes nothing.

`note`

Category element Core pattern EL30 Text Semantic family evidence ![note base contour](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/symbols/note.svg)Base contour or default endpoint marks from the new renderer. Instance metadata, compartments and optional artwork add context in the full profile.

## Declare this role

```
element Example as note
```

Place the definition in a view whose profile permits this role. Reuse a shared definition with `use Example`.

## Drawn in these profiles

[`ddn@1`](DDN-reference-profiles-ddn-1)

## Also accepted as context or data in

These profiles can link to this role or read it as a data source, but do not draw it as one of their own symbols.

[`agent.flow@1`](DDN-reference-profiles-agent-flow-1) [`block.grid@1`](DDN-reference-profiles-block-grid-1) [`c4.dynamic@1`](DDN-reference-profiles-c4-dynamic-1) [`canvas.bmc@1`](DDN-reference-profiles-canvas-bmc-1) [`canvas.empathy@1`](DDN-reference-profiles-canvas-empathy-1) [`canvas.lean@1`](DDN-reference-profiles-canvas-lean-1) [`canvas.pest@1`](DDN-reference-profiles-canvas-pest-1) [`canvas.pestle@1`](DDN-reference-profiles-canvas-pestle-1) [`canvas.porter5@1`](DDN-reference-profiles-canvas-porter5-1) [`canvas.scorecard@1`](DDN-reference-profiles-canvas-scorecard-1) [`chart.arc@1`](DDN-reference-profiles-chart-arc-1) [`chart.basic@1`](DDN-reference-profiles-chart-basic-1) [`chart.beeswarm@1`](DDN-reference-profiles-chart-beeswarm-1) [`chart.boxplot@1`](DDN-reference-profiles-chart-boxplot-1) [`chart.calendar@1`](DDN-reference-profiles-chart-calendar-1) [`chart.candlestick@1`](DDN-reference-profiles-chart-candlestick-1) [`chart.circlepack@1`](DDN-reference-profiles-chart-circlepack-1) [`chart.density@1`](DDN-reference-profiles-chart-density-1) [`chart.densityheatmap@1`](DDN-reference-profiles-chart-densityheatmap-1) [`chart.dotplot@1`](DDN-reference-profiles-chart-dotplot-1) [`chart.edgebundle@1`](DDN-reference-profiles-chart-edgebundle-1) [`chart.force@1`](DDN-reference-profiles-chart-force-1) [`chart.funnel@1`](DDN-reference-profiles-chart-funnel-1) [`chart.gauge@1`](DDN-reference-profiles-chart-gauge-1) [`chart.heatmap@1`](DDN-reference-profiles-chart-heatmap-1) [`chart.histogram@1`](DDN-reference-profiles-chart-histogram-1) [`chart.packedbubble@1`](DDN-reference-profiles-chart-packedbubble-1) [`chart.parallelcoords@1`](DDN-reference-profiles-chart-parallelcoords-1) [`chart.qq@1`](DDN-reference-profiles-chart-qq-1) [`chart.quality@1`](DDN-reference-profiles-chart-quality-1) [`chart.quantiledot@1`](DDN-reference-profiles-chart-quantiledot-1) [`chart.radar@1`](DDN-reference-profiles-chart-radar-1) [`chart.radialtree@1`](DDN-reference-profiles-chart-radialtree-1) [`chart.sankey@1`](DDN-reference-profiles-chart-sankey-1) [`chart.sunburst@1`](DDN-reference-profiles-chart-sunburst-1) [`chart.tidytree@1`](DDN-reference-profiles-chart-tidytree-1) [`chart.topk@1`](DDN-reference-profiles-chart-topk-1) [`chart.treemap@1`](DDN-reference-profiles-chart-treemap-1) [`chart.violin@1`](DDN-reference-profiles-chart-violin-1) [`chart.wordcloud@1`](DDN-reference-profiles-chart-wordcloud-1) [`cynefin.domains@1`](DDN-reference-profiles-cynefin-domains-1) [`erd.crowfoot@1`](DDN-reference-profiles-erd-crowfoot-1) [`event.model@1`](DDN-reference-profiles-event-model-1) [`geo.choropleth@1`](DDN-reference-profiles-geo-choropleth-1) [`geo.outline@1`](DDN-reference-profiles-geo-outline-1) [`geo.symbols@1`](DDN-reference-profiles-geo-symbols-1) [`git.history@1`](DDN-reference-profiles-git-history-1) [`matrix.ansoff@1`](DDN-reference-profiles-matrix-ansoff-1) [`matrix.bcg@1`](DDN-reference-profiles-matrix-bcg-1) [`matrix.crud@1`](DDN-reference-profiles-matrix-crud-1) [`matrix.heatmap@1`](DDN-reference-profiles-matrix-heatmap-1) [`matrix.raci@1`](DDN-reference-profiles-matrix-raci-1) [`matrix.relations@1`](DDN-reference-profiles-matrix-relations-1) [`matrix.storymap@1`](DDN-reference-profiles-matrix-storymap-1) [`matrix.tows@1`](DDN-reference-profiles-matrix-tows-1) [`msc.basic@1`](DDN-reference-profiles-msc-basic-1) [`packet.layout@1`](DDN-reference-profiles-packet-layout-1) [`panels.basic@1`](DDN-reference-profiles-panels-basic-1) [`panels.composed@1`](DDN-reference-profiles-panels-composed-1) [`panels.journey@1`](DDN-reference-profiles-panels-journey-1) [`panels.pyramid@1`](DDN-reference-profiles-panels-pyramid-1) [`panels.venn@1`](DDN-reference-profiles-panels-venn-1) [`quadrant.chart@1`](DDN-reference-profiles-quadrant-chart-1) [`railroad.syntax@1`](DDN-reference-profiles-railroad-syntax-1) [`sysml.sequence@1`](DDN-reference-profiles-sysml-sequence-1) [`table.records@1`](DDN-reference-profiles-table-records-1) [`timeline.basic@1`](DDN-reference-profiles-timeline-basic-1) [`timeline.gantt@1`](DDN-reference-profiles-timeline-gantt-1) [`uml.communication@1`](DDN-reference-profiles-uml-communication-1) [`uml.communication@2`](DDN-reference-profiles-uml-communication-2) [`uml.object@1`](DDN-reference-profiles-uml-object-1) [`uml.object@2`](DDN-reference-profiles-uml-object-2) [`uml.sequence@1`](DDN-reference-profiles-uml-sequence-1) [`uml.sequence@2`](DDN-reference-profiles-uml-sequence-2) [`uml.timing@1`](DDN-reference-profiles-uml-timing-1) [`uml.timing@2`](DDN-reference-profiles-uml-timing-2)

Standard presentation values

```
{
  "colour": "#525E65",
  "fill": "#F2F4F5",
  "shape": "note",
  "glyph": "note",
  "text_label": "Note / explanation",
  "token_required_when_ambiguous": true,
  "defaults": {},
  "composition_defaults": {
    "sections": [
      "name",
      "type",
      "notes"
    ],
    "order": [
      "table",
      "notes"
    ],
    "note_height": 180,
    "note_wrap": "auto"
  }
}
```

Registered metadata fields

`x_activation, x_category, x_chen, x_diagram, x_duration, x_hmscref, x_icon, x_instance, x_invariant, x_record, x_requirement, x_sets, x_states, x_subdiagram, x_timeconstraint`

[Search properties for this role](DDN-reference-properties)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/roles/note.html). Current contract: `ddn-next-1`, utility API 1.0.

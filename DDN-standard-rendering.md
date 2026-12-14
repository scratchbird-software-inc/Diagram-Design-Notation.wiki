Standard

# Draw the same graphic from the same DDN.

The rendering specification says, in plain language with the arithmetic, how every element, connector, label and layout is drawn, so that two programs with no shared code produce the same picture.

## How it is written

- Each chapter is **checked against the reference code**: its worked examples are recomputed by a test, and the generated tables are regenerated and compared, so a chapter cannot drift from the viewer.

- The numbers are in **logical pixels**; text is measured in **Inter**, the standard font, and the specification says exactly how.

- Each chapter ends with the **open points** it leaves for decision. It is a draft for review, not yet a final standard.

## The conformance set

A program can test itself: [630 cases](DDN-standard-rendering-conformance) , each a small DDN file with the scene the reference code draws, and the width of every measured string in Inter.

## Foundations

### [Rendering foundations](DDN-standard-rendering-foundations)

Coordinates, the scene, the four drawing primitives, text and the standard font.

## Elements

### [Rendering: the card](DDN-standard-rendering-card)

The card: its width, its text and its title, with no word split.

### [Rendering: the shapes of the roles](DDN-standard-rendering-shapes)

The thirteen named shapes and how an element takes one.

### [Rendering: tables, notes and the body of a card](DDN-standard-rendering-tables)

Tables inside an element: columns, wrapping and headers.

### [Rendering: the role table](DDN-standard-rendering-roles)

The role table: the shape, colour and icon of every element and relation role.

### [Group titles](DDN-standard-rendering-group-titles)

The title of a group and the band it sits in.

### [Symbol terminals](DDN-standard-rendering-symbol-terminals)

The connection points of an icon, and how a connector names one.

### [Element tiles](DDN-standard-rendering-element-tiles)

Minimized tiles when zoomed out. A design, not yet built.

## Connectors

### [Rendering: relations, lines and marks](DDN-standard-rendering-relations)

The look of a relation: colour, width, dash and end marks.

### [Rendering: the geometry of a route](DDN-standard-rendering-route-geometry)

The geometry of a route: corners, crossings, bridges.

### [Rendering: where a connector meets an element](DDN-standard-rendering-attachment)

Where a connector meets an element.

### [Rendering: the connector planner](DDN-standard-rendering-planner)

The router that plans every connector of a view together.

### [Rendering: connector labels](DDN-standard-rendering-labels)

What a connector says, how wide it is counted, and where its label goes.

## Layout

### [Rendering: layout](DDN-standard-rendering-layout)

Where the elements of a view go: every algorithm, with worked examples.

## Diagram families

### [Rendering: sequence diagrams](DDN-standard-rendering-sequence)

Sequence diagrams.

### [Rendering: timing diagrams](DDN-standard-rendering-timing)

Timing diagrams.

### [Rendering: railroad syntax diagrams](DDN-standard-rendering-railroad)

Railroad syntax diagrams.

### [Rendering: Chen entity-relationship diagrams](DDN-standard-rendering-chen)

Chen entity-relationship diagrams.

### [Rendering: fishbone (cause and effect) diagrams](DDN-standard-rendering-fishbone)

Fishbone (cause and effect) diagrams.

### [Rendering: tree profiles and event modeling](DDN-standard-rendering-trees)

Organisation, work breakdown, family, fault and event trees, and event modeling.

### [Rendering: mind maps](DDN-standard-rendering-mindmap)

Mind maps: topics, branches and context.

### [Rendering: rack elevations](DDN-standard-rendering-rack)

Rack elevations: the unit scale and the devices pinned on it.

### [Rendering: data charts, the common part](DDN-standard-rendering-chart-common)

Data charts, the common part: records, bindings, plot, axes and legend.

### [Rendering: bar charts](DDN-standard-rendering-chart-bar)

Bar charts: grouped, stacked, percent, top-k and error intervals.

### [Rendering: line, area and point charts](DDN-standard-rendering-chart-line)

Line, area and point charts: gaps, trends and layers.

### [Rendering: pie, donut, funnel and gauge charts](DDN-standard-rendering-chart-pie)

Pie, donut, funnel and gauge charts.

### [Rendering: radar, parallel-coordinate and candlestick charts](DDN-standard-rendering-chart-radar)

Radar, parallel-coordinate and candlestick charts.

### [Rendering: histogram, Pareto and waterfall charts (the quality transforms)](DDN-standard-rendering-chart-quality)

Histogram, Pareto and waterfall charts (the quality transforms).

### [Rendering: sample charts (histogram, density, Q–Q and quantile dots)](DDN-standard-rendering-chart-samples)

Sample charts: histogram, density, Q–Q and quantile dots.

### [Rendering: distribution charts (box, violin, dot plot and beeswarm)](DDN-standard-rendering-chart-distributions)

Distribution charts: box, violin, dot plot and beeswarm.

### [Rendering: hierarchy charts (treemap, trees, sunburst, circle packing, packed bubbles)](DDN-standard-rendering-chart-hierarchy)

Hierarchy charts: treemap, trees, sunburst, circle packing and packed bubbles.

### [Rendering: link charts (Sankey, arc, force and edge bundle)](DDN-standard-rendering-chart-links)

Link charts: Sankey, arc, force and edge bundle.

### [Rendering: dense charts (heatmap, density heatmap, calendar and word cloud)](DDN-standard-rendering-chart-dense)

Dense charts: heatmap, density heatmap, calendar and word cloud.

### [Rendering: extruded charts (iso and depth)](DDN-standard-rendering-chart-extruded)

Extruded charts: the depth of bars, areas, pies, donuts and treemaps.

### [Rendering: matrices (RACI, CRUD, relationships, heatmap, strategy and story maps)](DDN-standard-rendering-matrices)

Matrices: RACI, CRUD, relationships, heatmap, strategy matrices and story maps.

### [Rendering: timelines (timeline.basic@1)](DDN-standard-rendering-timelines)

Timelines: bars, milestones, time zones, fiscal and business calendars, dependencies.

### [Rendering: maps (geo.outline@1, geo.symbols@1, geo.choropleth@1)](DDN-standard-rendering-maps)

Maps: outlines, symbols and choropleths, projections, the antimeridian and the horizon.

### [Rendering: panels and canvases (panels.*, canvas.*)](DDN-standard-rendering-panels)

Panels and canvases: the grid, the canvases, pyramid, Venn, journey and composed panels.

### [Rendering: the grid (sizes, text, header, alignment, formatting)](DDN-standard-rendering-grid)

The grid: sizes, wrapping, header, alignment, stripes and overrides, as set by the file.

## Reference tables

### [Shape reference (generated)](DDN-standard-rendering-reference-shapes)

The reference geometry of every element shape, drawn by the reference code.

### [Role reference (generated)](DDN-standard-rendering-reference-roles)

Every element and relation role with its drawing.

### [Mark reference (generated)](DDN-standard-rendering-reference-marks)

The end marks of connectors.

## Related

- [The DDN standard](DDN-standard)

- [Property and default codex](DDN-reference-properties)

- [Icons](DDN-icons)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/rendering/index.html). Current contract: `ddn-next-1`, utility API 1.0.

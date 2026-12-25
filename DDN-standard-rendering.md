Standard

# Draw the same graphic from the same DDN.

The rendering specification says, in plain language with the arithmetic, how every element, connector, label and layout is drawn, so that two programs with no shared code produce the same picture.

## How it is written

- Each chapter is **checked against the reference code**: its worked examples are recomputed by a test, and the generated tables are regenerated and compared, so a chapter cannot drift from the viewer.

- The numbers are in **logical pixels**; text is measured in **Inter**, the standard font, and the specification says exactly how.

- Each chapter ends with the **open points** it leaves for decision. It is a draft for review, not yet a final standard.

## The conformance set

A program can test itself: [1856 cases](DDN-standard-rendering-conformance) , each a small DDN file with the scene the reference code draws, and the width of every measured string in Inter.

## Foundations

### [Rendering foundations](DDN-standard-rendering-foundations)

Coordinates, the scene, the four drawing primitives, text and the standard font.

### [Rendering: the hand-drawn look](DDN-standard-rendering-handdrawn)

The hand-drawn look: every shape drawn a little crooked and twice, worked out so that every program draws the same.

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

### [Rendering: Kanban boards](DDN-standard-rendering-kanban)

Kanban boards: columns, cards, the limit and blocked cards.

### [Rendering: Flow metrics](DDN-standard-rendering-flow-metrics)

Flow metrics: the four figures, the day axis and one bar for each item.

### [Rendering: Resource load](DDN-standard-rendering-resource-load)

Resource load: bars for the assignments and the load of each time bucket.

### [Rendering: Dataset lineage](DDN-standard-rendering-lineage)

Dataset lineage: datasets, and arrows drawn by how sure each link is.

### [Rendering: Incident timeline](DDN-standard-rendering-incident)

Incident timeline: entries in time order, a kind badge, a state marker and a summary.

### [Rendering: SIPOC tables](DDN-standard-rendering-sipoc)

SIPOC table: five fixed columns, a numbered chain of steps and links between neighbouring columns.

### [Rendering: PDCA cycles](DDN-standard-rendering-pdca)

PDCA cycle: four stages in a loop, four arrows, and a met or not met mark on measured entries.

### [Rendering: DMAIC projects](DDN-standard-rendering-dmaic)

DMAIC project: five chevrons, a column of entries under each, and a review gate between phases.

### [Rendering: eight disciplines reports](DDN-standard-rendering-eight-disciplines)

Eight disciplines report: two rows of four numbered panels, a status marker on each, and a count of disciplines done.

### [Rendering: why-trees](DDN-standard-rendering-five-whys)

Five whys: a why-tree from the problem at the left, with a numbered level, a status mark, evidence and actions on each branch.

### [Rendering: force-field diagrams](DDN-standard-rendering-force-field)

Force-field analysis: a centre box for the change, driving forces at the left and restraining forces at the right, each with an arrow whose weight follows its declared score.

### [Rendering: interrelationship diagrams](DDN-standard-rendering-interrelationship)

Interrelationship diagram: issues as boxes on a circle with an arrow for each declared influence, and the number of arrows out and in on each box.

### [Rendering: process decision program charts](DDN-standard-rendering-pdpc)

Process decision program chart: the objective at the top, a row of steps, and under each step the failures and countermeasures the author listed, with feasible marks.

### [Rendering: product backlogs](DDN-standard-rendering-backlog)

Product backlog: a header band with the product goal, the items in priority order as numbered rows with a size, a ready mark and notes, grouped under the sprint they were selected into.

### [Rendering: daily progress boards](DDN-standard-rendering-daily)

Daily progress board: a header band with the sprint goal and the day, then columns of cards for work in progress, impediments and updates, with a link from an impediment to the work it blocks.

### [Rendering: sprint review sheets](DDN-standard-rendering-review)

Sprint review sheet: a header band with the sprint goal, then columns of cards for evidence, outcomes, feedback and proposed backlog changes, with a link from evidence to an outcome and from feedback to a change.

### [Rendering: retrospective boards](DDN-standard-rendering-retro)

Retrospective board: a header band with the sprint label, then columns of cards for prompts, contributions, themes and actions, with links from a contribution to a prompt or a theme and from a theme to an action.

### [Rendering: Definition of Done sheets](DDN-standard-rendering-dod)

Definition of Done sheet: a header band with the version and the increment, then columns of cards for scope, criteria and evidence, with links from evidence and scope to the criteria they support.

### [Rendering: burndown charts](DDN-standard-rendering-burndown)

Burndown chart: a plot of the work remaining on each day against the author's own ideal line, with the axis rule, the points, the legend and the day count.

### [Rendering: OKR trees](DDN-standard-rendering-okr)

OKR tree: a review-period band, the objectives in a row, and under each its key results with the one linear progress formula and its initiatives.

### [Rendering: strategy maps](DDN-standard-rendering-strategy-map)

Strategy map: perspective bands stacked top to bottom, the objectives inside them, and the arrows that are the author's own hypotheses.

### [Rendering: scenario boards](DDN-standard-rendering-scenario)

Scenario board: a baseline and scenarios side by side, the assumptions and measures that change, and the plain differences from the baseline.

### [Rendering: Double Diamond](DDN-standard-rendering-double-diamond)

Double Diamond: four phase columns under two diamonds, the records in their phase as cards, and numbered arrows with the reason for each listed below.

### [Rendering: opportunity solution trees](DDN-standard-rendering-opportunity-tree)

Opportunity solution tree: an outcome at the top, then opportunities, solutions, assumptions and tests row by row, with evidence marks and test status and result as written.

### [Rendering: impact maps](DDN-standard-rendering-impact-map)

Impact map: a goal at the top, then the actors, the intended changes in behaviour and the deliverables row by row, with status and evidence as written.

### [Rendering: experiment records](DDN-standard-rendering-experiment)

Experiment record: hypotheses at the top, then their experiments, success criteria and observations row by row, with the decision and its reason as written.

### [Rendering: brainstorm records](DDN-standard-rendering-brainstorm)

Brainstorm record: the prompt in a header band, then the ideas as cards in rounds, in the order written, with contributor and status as written.

### [Rendering: affinity grouping records](DDN-standard-rendering-affinity)

Affinity grouping record: groups as blocks in a grid, numbered note cards stacked inside, also tags, pins that are not votes and an Ungrouped block.

### [Rendering: nominal group technique records](DDN-standard-rendering-nominal-group)

Nominal group technique record: private lists, the round-robin list, clarification notes and a ranking table with plain sums, no winner and no ordering by total.

### [Rendering: 1-2-4-All records](DDN-standard-rendering-one-two-four-all)

1-2-4-All record: a header band, four stage columns in a fixed order, numbered links from earlier to later entries and a numbered list, with no ranking and no participation claim.

### [Rendering: check sheets](DDN-standard-rendering-check-sheet)

Check sheet: a header band, a table of categories against columns with tally marks, row and column totals and a caption, with no sorting and no reliability claim.

### [Rendering: control charts](DDN-standard-rendering-control-chart)

Control chart: an individuals chart with X-bar, UCL and LCL from a baseline and a moving-range chart with its mean, computed by fixed formulas, with no rule suites and no verdict on control.

### [Rendering: house of quality](DDN-standard-rendering-qfd)

House of quality: a roof of plus and minus marks over the characteristic columns, need rows with weights, ring-style strength cells and an importance row computed as weight times number, with no ranking and no target.

### [Rendering: Kano model](DDN-standard-rendering-kano)

Kano model: the author's classification table as a grid, and for each feature a stacked bar of how many responses fall in each of six categories, with the most common category named only when exactly one is highest, and nothing inferred or recommended.

### [Rendering: spaghetti diagram](DDN-standard-rendering-spaghetti)

Spaghetti diagram: places at the positions the author gave, a numbered arrow for each step coloured and dashed by alternative, a legend and a table of steps, places and length for each alternative, with real lengths only when a scale is written and no alternative named best.

### [Rendering: quality plan](DDN-standard-rendering-quality-plan)

Quality plan: a table of the steps of a process with, for each step, the characteristics to control, the method, the acceptance criterion, the owner and the evidence, lists matched by position, numbered feeds links, and no claim that anything passed.

### [Rendering: architecture decision log](DDN-standard-rendering-adr)

Architecture decision log: record cards with a status chip, number, title, date and the sections that were written, supersession arrows with number badges from newer to older records, a caption of the counts, and no judgement of any decision.

### [Rendering: threat model](DDN-standard-rendering-threat-model)

Threat model: assets as boxes at the positions the author gave, dashed trust boundaries drawn around the assets inside them, flows with name, data and protocol and a bar for each boundary crossed, numbered threat badges on their targets, a table of every threat with its status, mitigations and evidence, a caption of the counts, and no verdict on any system.

### [Rendering: cybersecurity current and target profile](DDN-standard-rendering-csf-profile)

Cybersecurity profile: a band with the profile name, the ladder of state names and a note, a table of outcomes under function headings with the current and target state each shown as a ladder of small boxes, a gap word for each row, the evidence and the action, a caption of the counts, and no score, rating or claim of conformance.

### [Rendering: AI risk assessment](DDN-standard-rendering-ai-risk)

AI risk assessment: a band with the system name, purpose and a note, a strip of the lifecycle stages, chips for the stakeholders, a table of numbered risks with the response as a coloured chip, a caption of the counts, and no score, verdict or claim that the list is complete.

### [Rendering: control-to-evidence maps](DDN-standard-rendering-control-evidence)

Control-to-evidence map: a band with the map name and scope, a column of control cards with review chips, a column of evidence cards, numbered lines from each control to the evidence offered for it, a caption of the counts, and no score or claim that a control is met.

### [Rendering: risk response plan](DDN-standard-rendering-risk-response)

Risk response plan: a band with the plan name and the ladder of level names, a table of plans with response chips, owner, trigger, actions, before and after ladders and the change word, a caption of the counts, and no score or claim that a plan is adequate.

### [Rendering: postmortem record](DDN-standard-rendering-postmortem)

Postmortem record: a band with the title, incident, summary and impact, a timeline with a rule and a dot for each event, numbered contributing factors, a table of follow-up actions with status chips and the factors each addresses, a caption of the counts, and no cause, blame or promise that it will not happen again.

### [Rendering: request management](DDN-standard-rendering-request-management)

Request management record: a band with the record name and the ladder of stages, a table of requests with the requester, the owner, the information items with filled and empty boxes, a progress strip, the evidence, a tally of provided information and a caption of the counts for each stage, and no service level, age or completion claim.

### [Rendering: monitoring snapshot](DDN-standard-rendering-monitoring)

Monitoring snapshot: a band with the name and the as-of moment, a table of sources with the value, a gauge with the thresholds and a marker, a state chip and an age with a freshness chip, an events table with severity chips, a caption of the counts, and no health score, trend, forecast or alert.

### [Rendering: change enablement](DDN-standard-rendering-change-enablement)

Change log: a band with the log name and note, a table of changes with the type, the affected objects, the plan, review criteria with boxes and ticks and a tally, approval records with decision chips, status and outcome chips with the result, a caption of the counts, and no authorisation, risk rating or success rate.

### [Rendering: service-level review](DDN-standard-rendering-service-level-review)

Service-level review: a band with the review name and agreement, a table of objectives with the window, the target, the observation (typed in or computed from good and total), a gauge with a target tick and a marker, a met or missed chip and the signed margin, a caption of the counts, with every calculation shown and no penalty, credit or score.

### [Rendering: supplier collaboration](DDN-standard-rendering-supplier-collaboration)

Supplier collaboration: a band with the record name and two labelled party boxes, three tables (commitments, issues, handoffs) with numbers, status chips, the matched commitment of each issue and handoff and two small tick boxes for who has confirmed, and a caption of the counts, with no payment, score or contract reading.

### [Rendering: validation plan](DDN-standard-rendering-validation-plan)

Validation plan: a band with the plan name and the intended use, a row of stakeholder chips, one table of scenarios with the matched stakeholders, criteria boxes ticked from the met items with a p of n tally, the observation and a result chip, and a caption of the counts, with no certificate, percentage or verdict.

### [Rendering: role-based access record](DDN-standard-rendering-role-based-access)

Role-based access record: a band with the record name, the scope and a note, a roles list with numbers, holders one on each line and the inherited roles as recorded, a matrix of roles by resources with one chip for each recorded action (white chip with a coloured outline and dot for allow, a filled square and the word deny for deny), a list of grants not placed, and a caption of the counts, with no effective permission, evaluation or risk score.

### [Rendering: provenance record](DDN-standard-rendering-provenance)

Provenance record: a band with the record name and a note, three rows of boxes (agents, activities, entities; rounded boxes for entities, a corner marker for agents), straight lines with filled heads and numbered badges for the relations, a key of the shapes, a table of the relations and a caption of the counts, with no check that anything happened and no claim that it is true.

### [Rendering: linked glossary](DDN-standard-rendering-terminology)

Linked glossary: a band with the glossary name, the scope and a note, a table of the terms (number, label and id, aliases, definition with source and note, scope, status chip, links grouped as broader, narrower, related and replaced by, with a dashed box for a link that matches no term), an indented outline of broader and narrower terms with cycles broken at the first repeat, and a caption of the counts, with no judgement of any definition and no merging or translation.

### [Rendering: run lineage record](DDN-standard-rendering-run-lineage)

Run lineage record: a band with the record name, the namespace and a note, one section for each job with the job box and one row for each of its runs (the datasets read on the left, arrows into the run box with a state chip and the start and end as written, arrows out to the datasets written), a section for runs without a job, a row of datasets not used and a table of events with type chips, and a caption of the counts, with no scheduling, no success rate and no claim of completeness.

### [Rendering: multivoting records](DDN-standard-rendering-multivote)

Multivoting record: a table of items and ballots for each round, plain totals and votes used, no winner and no ordering by total.

### [Rendering: A3 problem-solving sheets](DDN-standard-rendering-a3)

A3 problem-solving sheet: a bordered sheet with seven numbered sections in two columns, a header strip, and an owner count on the actions.

### [Rendering: Chen entity-relationship diagrams](DDN-standard-rendering-chen)

Chen entity-relationship diagrams.

### [Rendering: Chebotko conceptual models](DDN-standard-rendering-chebotko-conceptual)

Chebotko conceptual model: the entities in one row on a common centre line, ordered so that related entities are neighbours, a diamond between neighbours and a diamond above the row for every other relationship, attribute ovals as wide as their names, and the cardinality of each end.

### [Rendering: Chebotko logical models](DDN-standard-rendering-chebotko-logical)

Chebotko logical model: table cards with one row for each column (name and type, then K, C up, C down or S in a marker cell as wide as its text) and the queries the table serves under the rows, every size following the text.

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

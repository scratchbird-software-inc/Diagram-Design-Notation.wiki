# Glossary

Plain-language meanings for the words DDN uses. If a wiki page uses one of these and links here, this is what it means.

**Appearance drawer** — the panel at the top of the tool where you change how a diagram *looks* (colours, fonts, spacing) without changing what it *says*.

**Arc diagram** — a network drawn with all nodes on one line and links as arcs above it. Long-distance connections and hubs stand out.

**Attribute** — a fact about an entity in Chen notation (an oval): a name, an email. The field-level detail of a thing.

**Authoring** — writing or editing DDN source. If you're changing the text, you're authoring.

**Box plot** — a statistical chart that draws the middle 50% of values as a box, the median as a line, whiskers to the typical extremes, and outliers as dots. Built for comparing spreads between groups.

**Bundle (format bundle)** — a named package of format choices (style, layout, page size) you can reuse. Like a saved "look" you can apply to any view.

**C4** — a lightweight architecture-diagram method with zoom levels: context (the system among people and neighbours) → container (its runnable parts) → component → code.

**Cardinality** — how many of one thing can belong to another. "One customer, many orders" is cardinality. In ER diagrams it's shown with little marks at the ends of the lines, like the [crow's foot](#crows-foot).

**Choropleth** — a map where regions are shaded by value: darker means more. Joins your records to a geography file by region id.

**Chrome** — the extra furniture around a diagram: the title block, the legend, the footer line. Not the diagram itself — the frame around it.

**Circle packing** — a packed-tree layout: parent circles contain child circles, sized by value. Pretty; better for structure than precise comparison.

**Composite state** — a state that contains its own little state machine (a frame of substates). Parallel regions inside it (dashed frames) run at the same time.

**Crow's foot** — the little three-pronged fork at the end of a line in an ER diagram. It means "many". It looks like a bird's foot, hence the name.

**CRUD** — Create, Read, Update, Delete: a matrix showing which steps perform which operations on which data.

**Data block** — the part of a DDN file that says what exists: the objects (things) and relations (connections). One file can hold several data blocks.

**DDN** — Diagram Design Notation, the text language this wiki teaches. Files end in `.ddn`.

**Density curve** — a smoothed estimate of a distribution's shape. Shows the shape; remember the smoothing is an estimate, not data.

**Dependency (on a timeline)** — a "this before that" link between tasks. Dependencies are what turn one delay into a visible chain.

**Depth (iso)** — the extrusion thickness of an isometric mark or node. Fixed in pixels, or bound to a data field so heights follow your numbers.

**Design mode** — the tool's mode where you can add and connect elements by clicking on the picture, not just by typing. Open the tool with `?mode=design`.

**DFD (data flow diagram)** — a map of how data moves: external entities, processes, stores, and named data flows. No decisions, no sequence — just data in motion and at rest.

**Distribution** — the shape of a pile of measurements: where they cluster, how far they spread. The subject of all statistical charts.

**Drawer** — one of the panels that slides in over the diagram stage: appearance (top), source (bottom), files (left), export (right), and animation (right, when the diagram moves).

**Edge bundling** — braiding similar network links into shared "cables" so a dense web reads as highways. Trades strand detail for structure.

**Element** — anything that shows up in a diagram: an object (a box) or a relation (a line).

**Entity** — a kind of thing a model remembers (Customer, Order). A box in crow's foot, a rectangle in Chen.

**Entry** — the `.ddn` file the tool starts from when a project has more than one file.

**Explore mode** — the tool's default mode. Full toolbar, all drawers available, nothing armed for editing.

**Field** — one line inside an object, like a column in a table. `customer_id` is a field of Customer.

**Fishbone (Ishikawa)** — a cause-and-effect diagram: the problem at the head, category bones off the spine, possible causes off the bones. A brainstorm organizer, not a proof.

**Fit (fit page / width / height)** — zoom buttons that resize the diagram so it fills the stage exactly.

**Force-directed layout** — a network layout where nodes repel and links pull, so clusters settle out by themselves. Distance means "less connected", not a measurement.

**Foreign key** — a field holding another entity's primary key, used to point at it.

**Format** — the part of DDN that controls how the drawing looks: style, colours, layout, page size. Kept separate from the data on purpose, so the same data can be drawn many ways.

**Frame** — a labelled region drawn around members in a view ("ON-PREMISES", "FULFILLMENT"). Grouping is presentation; the data doesn't change.

**Gantt chart** — see *timeline chart*.

**Glyph** — the little icon drawn in the corner of an element to show its kind (a table, a person, a gear).

**Heatmap** — a grid where colour intensity carries the value. Great for finding patterns (which hour × endpoint is hot), weaker for reading exact numbers.

**Histogram** — a statistical chart that bins measurements into ranges and shows counts as bars. The first look at any distribution.

**Hit policy** — a decision table's rule for rules: how many rows may answer one case. `unique` means exactly one — no overlaps.

**Isometric (iso)** — the 3D-look rendering where marks and nodes extrude into prisms. Optional module (`ddn-iso`); missing it draws a coded placeholder, never a silent gap.

**Kind** — what sort of thing an object or relation is. `kind: table` says "draw this as a database table". The kind picks the shape and the glyph.

**Legend** — the "relationship key" box beside a diagram that explains what the lines mean in words.

**Lifeline** — the vertical line under a participant in a sequence diagram. Messages land on it in time order, top to bottom.

**Mark** — the shape a chart uses to show data: bars, lines, points, pie slices. In DDN you pick it with `mark: bar`, `mark: line`, and so on.

**Meaning states (missing / null / undecided)** — DDN's three ways of saying "there's no value here". **Missing** means nobody wrote it down. **Null** means it was recorded as empty on purpose. **Undecided** means the choice hasn't been made yet. Three different facts — DDN keeps them apart so a diagram doesn't pretend they're the same.

**Median / quartile** — the middle value of a sorted pile (median); the values a quarter and three-quarters of the way through (quartiles). The numbers a box plot draws.

**Mind map** — a loose tree for brainstorms: a central idea, themes branching out. Structure without the formality.

**Mode** — the tool's overall personality, set in the URL: `diagram` (bare picture), `view` (picture plus zoom), `explore` (everything), `edit` (everything, source open), `design` (everything plus click-to-draw).

**Module** — the name a DDN file gives itself, so other files can import it without mix-ups.

**Motion / marker** — animation on a relation: a marker travelling the line (`motion: flow`) or the line pulsing (`motion: pulse`). SMIL-based; pausable and steppable in the tool.

**Outlier** — a measurement far from the rest. Drawn as its own dot on a box plot — a story worth checking, not a mistake to delete.

**Panel** — one titled slot in a dashboard grid, holding a complete view of its own. Dashboards compose panels; panels don't draw content themselves.

**PERT / CPM** — schedule-analysis diagrams that compute the critical path and float, rather than just drawing bars on a calendar.

**Pin / pinned** — an element whose position you've fixed by hand. Pinned things stay where you put them; unpinned things let the layout engine choose. "Drag pins" in the toolbar turns dragging-to-pin on and off.

**Primary key** — the field (or smallest set of fields) that identifies one row forever.

**Profile** — a named recipe for a diagram type, like `erd.crowfoot@1` or `flow.basic@1`. It tells the renderer which shapes, marks, and rules to use. There are 98 of them.

**Projection** — the part of a view that picks the picture family: `kind: graph` (boxes and lines), `kind: chart` (data charts), `kind: matrix` (grids), and more.

**Q-Q plot** — a chart plotting your data's quantiles against a perfect normal distribution's. Points on the diagonal ≈ normal; an S-curve means heavier tails.

**RACI** — Responsible (does it), Accountable (owns it — exactly one per row), Consulted (asked), Informed (told). A responsibility matrix; the one-A rule is enforced.

**Radial tree** — a hierarchy fanned out in a circle: parents nearer the centre, leaves around the rim. Good for wide trees.

**Record** — an object carrying a bundle of named values (`x_record`) — one row of data for charts, maps and networks.

**Refresh (replaceData)** — the live-data move: a host swaps a data block's records (matched by key) and re-renders. Same values → byte-identical picture; new values → only the marks move.

**Relation** — a line connecting two objects, with a kind that says what the connection means ("places", "flow.next", "ref").

**Render** — turn DDN text into the finished picture.

**Return (sequence)** — a dashed message arrow back to the caller (`x_return: true`), making request/response pairs explicit.

**Drill-down node** — an element that points at a detail view instead of repeating its content. Shows as a reference badge, a live inline child, a simplified thumbnail (shapes only, no text), or a frozen stored snapshot.

**[ScratchWeaver](https://scratchbird.ca/weaver)** — the project that *sponsors* the open-source ddn family (ddn, ddn-viewer, ddn-designer), and also the commercial full diagramming suite built on ddn (subscription, with some on-site licensing). ScratchRobin is the separate open-source database console/analytics project.
The open DDN tool includes bounded DDNA and KEEL L0 support; its renderer remains
notation-only and no database operations run in the viewer/designer.

**Source** — the DDN text itself. The "source drawer" is where you read and edit it in the tool.

**Stage** — the big area in the middle of the tool where the diagram is drawn. Drag to pan, scroll to zoom.

**State / transition** — a situation a thing can rest in (state) and the event that moves it to another (transition). The two pieces of every state machine.

**Sunburst** — a packed tree drawn as rings: centre is the root, each ring outward a deeper level, slice angle is share of the parent.

**Symbol map** — a map that leaves regions alone and marks *points* (events, sites) with sized or coloured symbols.

**Tidy tree** — the classic top-down hierarchy layout: parents above children, levels as ranks. The org-chart shape.

**Timeline chart (gantt)** — tasks as bars on a calendar: positioned by start date, lengthened by duration, linked by dependencies.

**Timing diagram** — one band per participant showing which state it's in at each moment on a shared (abstract) clock.

**Trace** — a scripted event sequence simulated through a state machine, checking where it lands. A diagram that doubles as a test.

**Transition** — see *state / transition*.

**Treemap** — a packed tree drawn as nested rectangles, area proportional to value. The workhorse for budgets and disks.

**Try it link** — a wiki link that opens the live tool with a real example already loaded, so you can poke at it instead of just reading.

**uid** — unique identifier: the internal name of an element. It's why you can rename a label ("Customer" → "Client") without breaking any lines — the lines follow the uid, not the label.

**Verb** — the kind of a relation, written like an action word: "places", "captures", "flow.next". Verbs read as sentences: *Customer —places→ Purchase*.

**View** — the part of a DDN file that says "draw *this* data, *this* way, as *this* kind of picture". One file can hold many views of the same data.

**Violin plot** — a box plot plus a mirrored density outline, showing where in the range the values actually pile up (including double peaks).

**Weak entity** — a thing with no key of its own, identified through its owner (an Order line needs its Order). Double rectangle in Chen notation.

**Worker** — a background helper inside your browser that does the drawing maths so the page stays smooth. `?worker=off` switches it off; the picture is identical, just drawn on the main thread.

**Workspace** — the set of `.ddn` files currently loaded in the tool. A workspace can be one file or a whole folder's worth, saved together as a `.zip` or `.json`.

**Zoom level (C4)** — which layer of a system a view shows: context, container, or component. Each C4 profile enforces its own participant set.

---

Updated for DDN 0.8.0 alpha; historical examples may declare earlier source dialects.


**DDNN** — optional text-document sidecar referenced by DDN elements, for shared
notes and code. It stores text, not executable database operations.

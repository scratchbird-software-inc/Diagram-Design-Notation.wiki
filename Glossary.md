# Glossary

Plain-language meanings for the words DDN uses. If a wiki page uses one of these and links here, this is what it means.

**Appearance drawer** — the panel at the top of the tool where you change how a diagram *looks* (colours, fonts, spacing) without changing what it *says*.

**Authoring** — writing or editing DDN source. If you're changing the text, you're authoring.

**Bundle (format bundle)** — a named package of format choices (style, layout, page size) you can reuse. Like a saved "look" you can apply to any view.

**Cardinality** — how many of one thing can belong to another. "One customer, many orders" is cardinality. In ER diagrams it's shown with little marks at the ends of the lines, like the [crow's foot](#crows-foot).

**Chrome** — the extra furniture around a diagram: the title block, the legend, the footer line. Not the diagram itself — the frame around it.

**Crow's foot** — the little three-pronged fork at the end of a line in an ER diagram. It means "many". It looks like a bird's foot, hence the name.

**Data block** — the part of a DDN file that says what exists: the objects (things) and relations (connections). One file can hold several data blocks.

**DDN** — Diagram Design Notation, the text language this wiki teaches. Files end in `.ddn`.

**Design mode** — the tool's mode where you can add and connect elements by clicking on the picture, not just by typing. Open the tool with `?mode=design`.

**Drawer** — one of the panels that slides in over the diagram stage: appearance (top), source (bottom), files (left), export (right), and animation (right, when the diagram moves).

**Element** — anything that shows up in a diagram: an object (a box) or a relation (a line).

**Entry** — the `.ddn` file the tool starts from when a project has more than one file.

**Explore mode** — the tool's default mode. Full toolbar, all drawers available, nothing armed for editing.

**Field** — one line inside an object, like a column in a table. `customer_id` is a field of Customer.

**Fit (fit page / width / height)** — zoom buttons that resize the diagram so it fills the stage exactly.

**Format** — the part of DDN that controls how the drawing looks: style, colours, layout, page size. Kept separate from the data on purpose, so the same data can be drawn many ways.

**Glyph** — the little icon drawn in the corner of an element to show its kind (a table, a person, a gear).

**Kind** — what sort of thing an object or relation is. `kind: table` says "draw this as a database table". The kind picks the shape and the glyph.

**Legend** — the "relationship key" box beside a diagram that explains what the lines mean in words.

**Mark** — the shape a chart uses to show data: bars, lines, points, pie slices. In DDN you pick it with `mark: bar`, `mark: line`, and so on.

**Meaning states (missing / null / undecided)** — DDN's three ways of saying "there's no value here". **Missing** means nobody wrote it down. **Null** means it was recorded as empty on purpose. **Undecided** means the choice hasn't been made yet. Three different facts — DDN keeps them apart so a diagram doesn't pretend they're the same.

**Mode** — the tool's overall personality, set in the URL: `diagram` (bare picture), `view` (picture plus zoom), `explore` (everything), `edit` (everything, source open), `design` (everything plus click-to-draw).

**Module** — the name a DDN file gives itself, so other files can import it without mix-ups.

**Pin / pinned** — an element whose position you've fixed by hand. Pinned things stay where you put them; unpinned things let the layout engine choose. "Drag pins" in the toolbar turns dragging-to-pin on and off.

**Profile** — a named recipe for a diagram type, like `erd.crowfoot@1` or `flow.basic@1`. It tells the renderer which shapes, marks, and rules to use. There are 98 of them.

**Projection** — the part of a view that picks the picture family: `kind: graph` (boxes and lines), `kind: chart` (data charts), `kind: matrix` (grids), and more.

**Relation** — a line connecting two objects, with a kind that says what the connection means ("places", "flow.next", "ref").

**Render** — turn DDN text into the finished picture.

**ScratchWeaver** — the name of the tool and the project around DDN. The browser tool, the viewer, the designer — that's ScratchWeaver.

**Source** — the DDN text itself. The "source drawer" is where you read and edit it in the tool.

**Stage** — the big area in the middle of the tool where the diagram is drawn. Drag to pan, scroll to zoom.

**Try it link** — a wiki link that opens the live tool with a real example already loaded, so you can poke at it instead of just reading.

**uid** — unique identifier: the internal name of an element. It's why you can rename a label ("Customer" → "Client") without breaking any lines — the lines follow the uid, not the label.

**Verb** — the kind of a relation, written like an action word: "places", "captures", "flow.next". Verbs read as sentences: *Customer —places→ Purchase*.

**View** — the part of a DDN file that says "draw *this* data, *this* way, as *this* kind of picture". One file can hold many views of the same data.

**Worker** — a background helper inside your browser that does the drawing maths so the page stays smooth. `?worker=off` switches it off; the picture is identical, just drawn on the main thread.

**Workspace** — the set of `.ddn` files currently loaded in the tool. A workspace can be one file or a whole folder's worth, saved together as a `.zip` or `.json`.

---

Applies to DDN 0.7.x.

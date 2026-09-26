# Matrices — RACI, CRUD and responsibility grids

## 1. What it is

A matrix diagram is a grid where **rows meet columns and the cell says the relationship**. Tasks down the side, people across the top, and each filled cell answers "what's the connection between *this* row and *that* column?" — a letter, a code, a value. RACI and CRUD are the two famous members; the family is bigger.

![A RACI matrix: process steps against roles, cells holding R/A/C/I codes](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-raci-1.svg)

## 2. What it's for

Matrices exist to answer the meetings that go in circles: **"wait, who actually owns this?"** A RACI grid forces one Accountable per row — the argument happens while filling the grid, not during the incident. CRUD does the same for data: which steps *create, read, update, delete* which tables — the fastest way to spot a table nobody maintains or a step that touches everything.

The matrix's superpower is **completeness**: empty cells are visible. A list of assignments can hide what nobody does; a grid shows it as a blank square, glaring at you.

## 3. Why this one and not another one

- **Matrix vs org chart:** an [org chart](Diagrams-Trees) is who *reports* to whom; a matrix is who *does* what. Different questions, both useful, often confused.
- **Matrix vs flowchart:** a [flowchart](Diagrams-Flowcharts) shows the order of work; a matrix shows responsibilities with no order at all. If "who" matters more than "when", grid it.
- **Matrix vs ERD:** CRUD and [ER diagrams](Diagrams-ERD) both talk about tables, but CRUD maps *behaviour on* the data, not the data's structure.
- **Matrix vs a big table in a doc:** honestly, similar — but a DDN matrix is *derived from your model* (rows, columns and cells come from real objects and relations), so it can't silently disagree with the flowchart built from the same file.

## 4. Example use cases

- **Project RACI:** steps against roles, one A per row ([live RACI](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — "03 / Model-derived RACI").
- **System CRUD:** processes against tables — find the unmaintained table ([live CRUD](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — "04 / Model-derived CRUD").
- **Portfolio grids:** BCG, Ansoff, TOWS strategy matrices ([live matrix pack](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/33-matrix-pack.ddn&mode=explore)).
- **A user-story map:** activities, tasks, releases as a matrix ([live story map](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/36-story-map.ddn&mode=explore)).

## 5. Meet the symbols

**The rows and columns.** Two declared lists — `rows: [...]`, `columns: [...]` — of objects from your data. Order is yours: put the scary rows first.

**The cell.** Filled automatically when a relation connects that row to that column: `relation: "analysis.assignment"` picks the relation kind, and `value: "x_assignment.code"` says what to write in the cell. The grid is *computed* from the same relations your other diagrams draw — edit the model, every derived view stays honest.

**The letters (RACI).** **R**esponsible (does the work), **A**ccountable (owns the outcome — exactly one per row, enforced: `DDN-PJ016`), **C**onsulted (asked first), **I**nformed (told after). The A-rule is the whole point: shared accountability is no accountability wearing a trench coat.

**The letters (CRUD).** **C**reate, **R**ead, **U**pdate, **D**elete — which lifecycle operations each row performs on each column's data. A column with no U is a table that only grows; a row with everything is a god-step. Both findings are why you drew it.

**The blank cell.** Not an error — a statement: "no relationship here". Reading the blanks deliberately ("should the treasurer really have *nothing* on the score table?") is an expert move.

## 6. Make it yourself

A tournament-weekend RACI for a hockey club. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.matrix.rink";

// Who does what when the rink hosts a tournament: a RACI matrix.
data tasks {
    object book "Book the ice" { kind: "analysis.task"; }
    object refs "Hire referees" { kind: "analysis.task"; }
    object score "Run the score table" { kind: "analysis.task"; }
}
data people {
    object coordinator "Coordinator" { kind: "analysis.role"; }
    object treasurer "Treasurer" { kind: "analysis.role"; }
    object volunteer_lead "Volunteer lead" { kind: "analysis.role"; }
}
data duty {
    relation a1 "books" @tasks.book -> @people.coordinator { kind: "analysis.assignment"; x_assignment: { code: "A" }; }
    relation r1 "pays" @tasks.book -> @people.treasurer { kind: "analysis.assignment"; x_assignment: { code: "R" }; }
    relation a2 "hires" @tasks.refs -> @people.coordinator { kind: "analysis.assignment"; x_assignment: { code: "A" }; }
    relation r2 "phones" @tasks.refs -> @people.volunteer_lead { kind: "analysis.assignment"; x_assignment: { code: "R" }; }
    relation a3 "owns" @tasks.score -> @people.coordinator { kind: "analysis.assignment"; x_assignment: { code: "A" }; }
    relation r3 "staffs" @tasks.score -> @people.volunteer_lead { kind: "analysis.assignment"; x_assignment: { code: "R" }; }
    relation c3 "advises" @tasks.score -> @people.treasurer { kind: "analysis.assignment"; x_assignment: { code: "C" }; }
}

view tournament_raci "Tournament / RACI" {
    data: [@tasks, @people, @duty];
    projection { kind: matrix; profile: "matrix.raci@1"; rows: [@tasks.book, @tasks.refs, @tasks.score]; columns: [@people.coordinator, @people.treasurer, @people.volunteer_lead]; relation: "analysis.assignment"; value: "x_assignment.code"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the model-derived RACI and CRUD live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) · [Try the strategy matrices](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/33-matrix-pack.ddn&mode=explore)

**Gentle next steps:**

1. **Break the A-rule.** Change the score table's `A` to a second `R` (delete the a3 line) and Apply — `DDN-PJ016` refuses, because a row with no owner is how ice-time gets double-booked.
2. **Add a task.** "Book the trophy case" with its own A and R. Watch the grid grow a row with zero drawing effort.
3. **Flip to CRUD.** Rewrite the idea as tasks × data ("registrations", "payments") with C/R/U/D codes — check the [live CRUD](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) when you're done.

**Common mistakes:**

- **Two A's "to be safe".** The grid will reject it (`DDN-PJ016`), and reality would too — when two people own the outcome, nobody does.
- **Everyone is R, nobody is C or I.** If every cell is R, the matrix says nothing. Consulted and Informed are where the honesty lives.
- **Matrices of everything.** Rows × columns grows fast. Twelve rows is a tool; forty is wallpaper.
- **Letting the grid drift from the work.** Deriving it from the model (like the examples) means the flowchart and the RACI can't disagree — maintain *one* model, not two pictures.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [governance & responsibility kinds](Ref-Kinds-Governance) · [analytics & reporting kinds](Ref-Kinds-Analytics) · [governance relations](Ref-Relations-Governance) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Trees (org charts)](Diagrams-Trees) · [Decision tables](Diagrams-Decision-tables) · [Flowcharts](Diagrams-Flowcharts) · [ER diagrams](Diagrams-ERD)

---

Applies to DDN 0.7.x.

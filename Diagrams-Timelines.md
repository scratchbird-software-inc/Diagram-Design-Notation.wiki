# Timelines and gantt charts

## 1. What it is

A timeline (gantt) chart lays tasks out on a calendar: one bar per task, positioned by start date, lengthened by duration, optionally tied to its neighbours by dependency arrows. It's the picture that turns "the project" into "oh, *that's* when things collide".

![A gantt-style timeline: dated task bars with dependency links](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/timeline-basic-1.svg)

## 2. What it's for

Timelines answer the questions dates hide: **what overlaps, what's tight, what slips first?** A task list says *what*; the timeline says *when* and *what's in the way*. The dependency arrows are the grown-up part: they turn "registration runs late" into "so tryouts move, so the practice block shrinks" — a chain you can point at before it happens.

## 3. Why this one and not another one

- **Timeline vs flowchart:** a [flowchart](Diagrams-Flowcharts) shows order and decisions but no calendar; a timeline shows calendar and duration but no decisions. "What happens if they say no?" is a flowchart; "what happens if it's late?" is a timeline.
- **Timeline vs state machine:** [states](Diagrams-States) are about what *stage* one thing is in; a timeline is about many tasks sharing one calendar.
- **Timeline vs sequence/timing diagrams:** [timing diagrams](Diagrams-Sequence) plot abstract states against seconds; timelines plot dated work against real dates.
- **Timeline vs PERT/CPM:** when the *critical path* and float calculations are the point, that's the PERT family ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/52-pert-cpm.ddn&mode=explore)) — a gantt shows the schedule; PERT analyses it.

## 4. Example use cases

- **A sports season:** registration → tryouts → practice block → tournament (the example below).
- **A procurement schedule** with supplied dates ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — "21 / Supplied-date procurement schedule").
- **A release plan** with analysis attached ([PERT/CPM live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/52-pert-cpm.ddn&mode=explore)).
- **An event run-sheet:** setup, doors, first period, teardown — overlapping bars welcome.

## 5. Meet the symbols

**The bar.** One record per task with `start` and `end` dates: `x_record: { start: "2026-09-12", end: "2026-09-20" }`. The view maps them with `start:` and `end:` bindings, and the calendar axis draws itself. A task's *length* is its duration — long bars attract the questions they deserve.

**The status.** A record field like `status: "Done"` lets the bar say how it's going. The chart draws it; your job is to keep it true — a timeline whose statuses are three weeks old is a historical document.

**The dependency arrow.** A relation (`analysis.precedes`) listed in the view's `dependencies:` — "register first, *then* tryouts". Dependencies are what separate a schedule from a pile of bars: they're the mechanism by which one slip becomes a visible chain.

**The calendar axis.** Real dates, scaled automatically. Unlike the abstract seconds of a timing diagram, "September" means September — which is why timelines are the diagram non-specialists read fastest.

## 6. Make it yourself

A hockey-season plan: four dated tasks, three dependencies. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.timeline.season";

// Planning a hockey season: bars on a calendar, with dependencies.
data plan {
    object register "Registration" { kind: "analysis.task"; x_record: { start: "2026-08-15", end: "2026-09-10", status: "Done" }; }
    object tryouts "Tryouts" { kind: "analysis.task"; x_record: { start: "2026-09-12", end: "2026-09-20", status: "Done" }; }
    object practice "Practice block" { kind: "analysis.task"; x_record: { start: "2026-09-22", end: "2026-11-28", status: "Under way" }; }
    object tournament "Holiday tournament" { kind: "analysis.task"; x_record: { start: "2026-12-27", end: "2026-12-30", status: "Planned" }; }
}
data order_of_play {
    relation d1 "register first" @plan.register -> @plan.tryouts { kind: "analysis.precedes"; }
    relation d2 "teams then train" @plan.tryouts -> @plan.practice { kind: "analysis.precedes"; }
    relation d3 "mid-season break" @plan.practice -> @plan.tournament { kind: "analysis.precedes"; }
}

view season "Season plan / timeline" {
    data: [@plan, @order_of_play];
    projection { kind: timeline; profile: "timeline.basic@1"; records: [@plan.register, @plan.tryouts, @plan.practice, @plan.tournament]; start: "x_record.start"; end: "x_record.end"; dependencies: [@order_of_play.d1, @order_of_play.d2, @order_of_play.d3]; width: 1100px; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the procurement gantt live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) · [Try the PERT/CPM analysis view](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/52-pert-cpm.ddn&mode=explore)

**Gentle next steps:**

1. **Compress the gap.** Registration ends Sep 10, tryouts start Sep 12 — move tryouts to Sep 8 and watch the bars overlap. Is that allowed? That's a *dependency* question, and now it's visible.
2. **Add the playoffs.** A bar after the tournament with a dependency from it. Feel the schedule get real.
3. **Same tasks, flow view.** Draw the four tasks as a [flowchart](Diagrams-Flowcharts) — no dates, just order. Which view would you bring to the planning meeting, and which to the risk review?

**Common mistakes:**

- **Dependencies as decoration.** An arrow that doesn't reflect a real constraint ("it would be nice if…") makes every later slip-analysis fiction.
- **Dates with no owner.** Every bar needs a name attached in the data or the legend; an unowned deadline is a wish.
- **The pristine plan.** If the timeline never gets updated after week one, stop projecting it in meetings — a stale gantt actively misleads.
- **Hours-long tasks on a year-long axis.** Scale mismatches flatten detail. Split: one view for the season, one for tournament week.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [time & lifecycle kinds](Ref-Kinds-Temporal) · [control relations (what happens next)](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Sequence and timing diagrams](Diagrams-Sequence) · [State machines](Diagrams-States) · [Flowcharts](Diagrams-Flowcharts) · [Matrices](Diagrams-Matrices)

---

Applies to DDN 0.7.x.

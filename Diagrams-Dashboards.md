# Dashboards — panels, composed views and live data

## 1. What it is

A dashboard is several diagrams sharing one page so the eye can compare them. In DDN, a dashboard is just another view: the `panels.composed@1` profile arranges *other views* — each one a complete diagram in its own right — into a grid of titled panels.

![A composed dashboard: four panels, each a different view](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/panels-composed-1.svg)

And the "live" part: because every panel renders from the same workspace data, a host app can swap in fresh numbers and the whole dashboard re-draws. That's refresh — same structure, new facts.

## 2. What it's for

Dashboards answer **"is everything OK right now?"** — a question no single chart can carry. The point isn't decoration; it's *co-location*: the number you watch next to the trend it's part of, the chart beside the table that explains it. A good dashboard ends a status meeting in thirty seconds ("green, green, green, that one — talk about that one").

## 3. Why this one and not another one

- **Dashboard vs one big chart:** if one chart answers the question, make one chart. Panels are for *several questions asked together*.
- **Dashboard vs report:** dashboards are for watching (current state, refreshed); reports are for deciding (analysis, frozen in time). Export the dashboard as SVG and it becomes a report page — the same view, different job.
- **Dashboard vs slide deck:** if you're *telling* a story with an order and a punchline, that's slides. Dashboards have no plot — they're instruments, not narrative.

## 4. Example use cases

- **A quality dashboard:** Pareto, histogram, heat bands, lifecycle in four panels ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) — "17 / Dashboard Quality").
- **A reusable panel template:** the same SWOT panel stamped out for different teams ([live SWOT panels](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — "23 / Reusable SWOT panel template").
- **A live metrics tile:** a bar chart whose numbers a host page swaps every few seconds ([live data-refresh embed](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/data-refresh.html)).
- **A depth-driven monitor:** isometric bars whose heights follow live load ([live iso load monitor](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/iso-load-monitor.html)).

## 5. Meet the symbols

**The panel.** One slot in the grid: `{ id, title, row, column, view }`. The `view` is a reference to *another view in the same file* — panels don't draw their own content, they frame views that already work alone. `columns:` sets the grid width; the panels file in by row and column.

**The title.** Each panel's caption. This is what turns four charts into an instrument panel: "Minutes by day", "The week as a line" — a reader should know what each gauge *is* without a tour guide.

**The shared data.** All panels read from the same workspace, so every panel tells a consistent story about the same facts. Two panels that disagree are a data bug the dashboard just caught.

**Refresh, plainly.** The tool itself is not a polling machine — it draws what it's given. "Live" means a *host* does three things on a timer: fetch new numbers, call `ws.replaceData("name", rows)` to swap a data block's records (matching by key, so reordered rows never scramble identity), and re-render. DDN's side of the bargain: replace the *same* values and you get a byte-identical picture; replace with new values and only the marks move. Explicitly bound charts report added records (`DDN-W015`) instead of silently growing a series, and removing a bound record is rejected — a dashboard that quietly lies is worse than none. The mechanics live on [Dev quickstart](Dev-Quickstart) and the [data-refresh embed](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/data-refresh.html).

## 6. Make it yourself

A two-panel team dashboard — the same practice data as bars and as a line. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply, then open the "Team dashboard" view:

```
ddn "0.5";
module "wiki.panels.dugout";

// A two-panel team dashboard: one view per panel, composed by panels.composed.
data practice {
    object mon "Mon" { kind: record; x_record: { day: "Mon", minutes: 20, unit: "min" }; }
    object tue "Tue" { kind: record; x_record: { day: "Tue", minutes: 35, unit: "min" }; }
    object wed "Wed" { kind: record; x_record: { day: "Wed", minutes: 15, unit: "min" }; }
    object thu "Thu" { kind: record; x_record: { day: "Thu", minutes: 40, unit: "min" }; }
    object fri "Fri" { kind: record; x_record: { day: "Fri", minutes: 25, unit: "min" }; }
}

view minutes_chart "Practice minutes" {
    data: [@practice];
    projection { kind: chart; profile: "chart.basic@1"; records: [@practice.mon, @practice.tue, @practice.wed, @practice.thu, @practice.fri]; mark: bar; x: "x_record.day"; y: "x_record.minutes"; unit: "min"; width: 640px; height: 420px; }
    publication { size: content; fit: none; }
}

view minutes_line "Practice trend" {
    data: [@practice];
    projection { kind: chart; profile: "chart.basic@1"; records: [@practice.mon, @practice.tue, @practice.wed, @practice.thu, @practice.fri]; mark: line; x: "x_record.day"; y: "x_record.minutes"; unit: "min"; width: 640px; height: 420px; }
    publication { size: content; fit: none; }
}

view dugout "Team dashboard" {
    data: [@practice];
    projection { kind: panels; profile: "panels.composed@1"; columns: 2; panels: [{ id: "left", title: "Minutes by day", row: 0, column: 0, view: @minutes_chart }, { id: "right", title: "The week as a line", row: 0, column: 1, view: @minutes_line }]; }
}
```

[Try the four-panel quality dashboard live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) · [See live refresh in an embed](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/data-refresh.html)

**Gentle next steps:**

1. **Add a panel.** Add a pie-mark view of the same records and a third panel on row 1. When does a third gauge stop adding information?
2. **Retitle honestly.** Rename the line panel to what it actually shows ("Trend across the week"). Panel titles are the dashboard's user interface.
3. **Simulate a refresh.** Change `wed`'s minutes from 15 to 30 and Apply — every panel moves together. That "together" is the whole point of shared data.

**Common mistakes:**

- **Sixteen gauges.** Attention is the scarce resource. Four to six panels per screen; the rest is a second dashboard.
- **Panels that can't stand alone.** Each panel view should make sense exported by itself — a dashboard is a composition, not a crutch.
- **Refresh theatre.** Updating every second when the decision is daily trains people to ignore the dashboard. Refresh at the speed of the slowest decision it feeds.
- **Silent data gaps.** A missing feed must show as a hole, not as yesterday's numbers or a zero. DDN's missing/null states exist for this; use them in the records.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [analytics & reporting kinds](Ref-Kinds-Analytics) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Charts](Diagrams-Charts) · [Statistical charts](Diagrams-Charts-Statistical) · [Isometric](Diagrams-Isometric) · [Dev quickstart](Dev-Quickstart)

---

Applies to DDN 0.7.x.

# Charts (bar, line, pie and friends)

## 1. What it is

A chart turns numbers into shapes so your eyes can do the maths. Bar lengths, line slopes, pie slices — the picture does the comparing, so the reader doesn't have to hold six numbers in their head.

![A DDN bar chart of measured values](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)

In DDN, charts aren't drawn box by box. You hand over **records** (little bundles of data) and pick a **mark** (bar, line, pie…). The chart is computed from the data — change a number, the bars move.

## 2. What it's for

Charts answer the questions tables can't: *Which is biggest? Is it going up or down? How is it spread out? Does this one stick out?* A column of forty numbers hides those answers; the same numbers as bars practically shout them.

Charts are also honest-to-goodness evidence. "Sales feel slow" is an opinion; a line chart of the last twelve weeks is something the team can point at and argue from.

## 3. Why this one and not another one

The rule of thumb: **a chart when numbers matter, a graph when connections matter.**

- **Bar chart** — comparing amounts across categories (practice minutes per day, sales per region). The all-rounder; start here.
- **Line chart** — change over time. The slope *is* the story.
- **Pie chart** — parts of one whole (budget split). Only a few slices, and only when "share of total" is the actual question — people are bad at comparing angles.
- **Histogram / density / violin** — how values are *spread out* (typical? skewed? two clumps?). Different question from "which is biggest".
- **Not a chart at all?** If you're drawing steps, that's a [flowchart](Diagrams-Flowcharts); stored things and their counts, an [ER diagram](Diagrams-ERD). Charts have no boxes-and-lines meaning — only numbers, shaped.

## 4. Example use cases

- **Practice log:** minutes practised each day — the bar chart below.
- **Team dashboard:** response times per service ([live bar chart with error bars](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/66-chart-overlays.ddn&mode=explore)).
- **Spread of response times:** histogram, density, Q-Q ([live distribution charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/62-distribution-charts.ddn&mode=explore)).
- **Radar / funnel / gauge:** profile completion, conversion steps, capacity ([live radar](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/19-radar-chart.ddn&mode=explore) · [funnel](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/20-funnel-chart.ddn&mode=explore) · [gauge](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/21-gauge-chart.ddn&mode=explore)).
- **Hockey pool:** points per player across a season — a grouped bar or line per player.

## 5. Meet the symbols

**Records.** In DDN a chart's raw material is a set of objects with `kind: record` and an `x_record` bundle of named values: `{ day: "Mon", minutes: 20, unit: "min" }`. Each record is one row of your spreadsheet, basically.

**The mark.** `mark:` picks the shape the data wears — `bar`, `line`, `pie`, `histogram`, and many more. The same records can wear different marks; the right one depends on the question, not the data.

**The axes (`x:` and `y:`).** You name which record field feeds which axis: `x: "x_record.day"; y: "x_record.minutes"`. The chart draws and labels the scales for you.

**The unit.** `unit: "min"` (and each record's matching `x_record.unit`) keeps the numbers honest — the chart checks that every record carries the same unit, so "20 minutes" never gets silently added to "20 seconds". That's a real bug class in real dashboards; DDN just refuses (`DDN-PJ034`).

**The legend and labels.** Multi-series charts get a legend; values get labelled per the profile's rules. The [title block and footer](Guide-Using-the-tool) frame the chart like any other view.

**Missing, null, undecided.** Real data has holes, and DDN won't pretend otherwise: a record can mark a value *missing* (not recorded), *null* (recorded empty), or *undecided*. The chart shows the hole instead of inventing a zero — a bar of height zero and *no data* are very different claims, and a trustworthy chart says which one it means.

## 6. Make it yourself

A complete practice-log bar chart. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.charts.practice";

// Minutes of practice per day, one record per day.
data practice {
    object mon "Mon" { kind: record; x_record: { day: "Mon", minutes: 20, unit: "min" }; }
    object tue "Tue" { kind: record; x_record: { day: "Tue", minutes: 35, unit: "min" }; }
    object wed "Wed" { kind: record; x_record: { day: "Wed", minutes: 15, unit: "min" }; }
    object thu "Thu" { kind: record; x_record: { day: "Thu", minutes: 40, unit: "min" }; }
    object fri "Fri" { kind: record; x_record: { day: "Fri", minutes: 25, unit: "min" }; }
}

view practice_chart "Practice minutes by day" {
    data: [@practice];
    projection {
        kind: chart;
        profile: "chart.basic@1";
        records: [@practice.mon, @practice.tue, @practice.wed, @practice.thu, @practice.fri];
        mark: bar;
        x: "x_record.day";
        y: "x_record.minutes";
        unit: "min";
        width: 900px;
        height: 560px;
    }
    publication { size: content; fit: none; }
}
```

[Try a live chart example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/59-data-refresh.ddn&mode=explore)

**Gentle next steps:**

1. **Add a day.** Add a `sat` record with 50 minutes and add `@practice.sat` to the `records:` list. New bar, axes re-scaled, nothing else touched.
2. **Change the mark.** `mark: bar;` → `mark: line;`. Same data, different story — for seven days either works; for seventy, the line wins.
3. **Break the unit.** Change one record's `unit: "min"` to `"minutes"` and Apply. The chart refuses with a coded message. Fix it — and remember that the chart just protected a reader.
4. **Go statistical.** Open the [distribution charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/62-distribution-charts.ddn&mode=explore) and compare the histogram with the density view of the *same records*.

**Common mistakes:**

- **Pie for everything.** Past five or six slices, pie charts are guesswork. Bars compare better almost every time.
- **Line for categories.** Lines imply "in between" values exist. Days of the week connect fine; separate departments don't.
- **Truncated axes.** Starting the y-axis above zero makes small differences look huge. (DDN's chart profiles start value axes at zero for exactly this reason.)
- **Charting the wrong number.** "Total sales per rep" hides the star with three giant clients and the struggler with forty small ones. Sometimes the spread matters more than the total — that's what histograms and box plots are for.
- **Decorating.** 3D effects and rainbow palettes add ink, not information. If a colour doesn't mean something, let the palette choose it.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [analytics & reporting kinds](Ref-Kinds-Analytics) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [ER diagrams](Diagrams-ERD)
- [Passing data in and out](Dev-Passing-data-in-and-out) — how apps feed live records to charts.

---

Applies to DDN 0.7.x.

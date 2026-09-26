# Packed trees — sunburst, circle packing and treemaps

## 1. What they are

Packed trees draw a hierarchy where **size is the point**. Each branch fills space in proportion to its value: rings of a sunburst, nested circles of circle packing, or the chopped-up rectangles of a treemap. The [plain tree page](Diagrams-Trees) was about who contains whom; this page is about *how much* each branch holds.

![A sunburst: a hierarchy drawn as rings sized by value](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-sunburst-1.svg)

## 2. What they're for

"Where did the money go?" "What's eating the disk?" "Which region sells what?" Packed layouts answer *part-whole* questions at two depths at once: the big split (ice vs people vs gear) and the detail inside each split, in one glanceable picture. A treemap of storage by domain tells a room where the cleanup should start before anyone opens a spreadsheet.

## 3. Why these and not others

- **Packed vs plain trees:** [tidy/radial trees](Diagrams-Trees) show structure and names beautifully but give every leaf the same ink. If the leaves differ by a factor of fifty, pack them.
- **Sunburst vs treemap vs circles:** sunbursts read level-by-level outward (great for two or three levels); treemaps make the *areas* easiest to compare and label; circle packing is the prettiest and the least precise — fine for showing off structure, weak for comparing values.
- **Packed vs pie:** a [pie chart](Diagrams-Charts) shows one level of a whole; packed trees show several levels of the same whole. If there's no hierarchy, you want the pie (or a bar).
- **Packed vs bar:** bars compare values more precisely. Packed trees win only when the hierarchy itself is part of the question.

## 4. Example use cases

- **Storage by domain and table:** the treemap that starts the cleanup debate ([live treemap](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/23-treemap.ddn&mode=explore)).
- **Sales by region and product family:** the same records as a [sunburst](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-sunburst-1.svg), a [circle pack](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-circlepack-1.svg), or a tidy tree ([live tree charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/63-tree-charts.ddn&mode=explore) — flip the views; same data).
- **A club budget:** where the money goes, area by area — the example below.
- **Website sections by page count:** which silo grew when nobody looked.

## 5. Meet the symbols

**The path.** Packed charts build the hierarchy from dotted paths in records — `"Ice.Winter.Ice rental"` becomes Ice → Winter → Ice rental. You don't draw the tree at all; paths in, packing out. Rename a path and the item moves branch — the structure *is* the data.

**The ring (sunburst).** The centre is the root; each ring outward is one level deeper. The *angle* of a slice is its share of the parent. Two things to read instantly: which first-level slice dominates, and how it's split underneath.

**The rectangle (treemap).** The whole is a rectangle, recursively chopped into smaller rectangles by value. Areas are directly comparable — "Tools is about twice Parts" — which is why treemaps are the workhorse for budgets and disks.

**The circle (circle packing).** Parent circles contain child circles, sized by value. Beautiful for revealing nesting; use it to show *structure*, not to settle bets about exact ratios.

**The value and unit.** The number that sizes everything (`y: "x_record.cost"`), with the same unit honesty as every DDN chart — mixed units are rejected, not silently added.

## 6. Make it yourself

A club budget as a sunburst. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.packed.budget";

// A club budget as dotted paths: area.team.item.
data budget {
    object b1 "Ice.Winter.Ice rental" { kind: record; x_record: { path: "Ice.Winter.Ice rental", cost: 420, unit: "kCAD" }; }
    object b2 "Ice.Winter.Zamboni" { kind: record; x_record: { path: "Ice.Winter.Zamboni", cost: 90, unit: "kCAD" }; }
    object b3 "Ice.Summer.Ice rental" { kind: record; x_record: { path: "Ice.Summer.Ice rental", cost: 180, unit: "kCAD" }; }
    object b4 "People.Coaches" { kind: record; x_record: { path: "People.Coaches", cost: 260, unit: "kCAD" }; }
    object b5 "People.Staff" { kind: record; x_record: { path: "People.Staff", cost: 140, unit: "kCAD" }; }
    object b6 "Gear" { kind: record; x_record: { path: "Gear", cost: 60, unit: "kCAD" }; }
}

view budget_sunburst "Club budget / sunburst" {
    data: [@budget];
    projection { kind: chart; profile: "chart.sunburst@1"; records: [@budget.b1, @budget.b2, @budget.b3, @budget.b4, @budget.b5, @budget.b6]; mark: sunburst; x: "x_record.path"; y: "x_record.cost"; unit: "kCAD"; width: 900px; height: 620px; }
    publication { size: content; fit: none; }
}
```

[Try the treemap live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/23-treemap.ddn&mode=explore) · [Try all the tree charts of one dataset](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/63-tree-charts.ddn&mode=explore)

**Gentle next steps:**

1. **Re-pack it.** Change the mark to `circlepack` or open the [treemap example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/23-treemap.ddn&mode=explore) — same paths, three different stories. Which would you put on the club's AGM slide?
2. **Add a level.** Add `"Ice.Winter.Ice rental.Prime time"` and `".Non-prime"` as two records replacing the single rental line (split the 420). The winter slice gains a ring.
3. **Test a small slice.** Add `"Gear.Spare pucks"` at 4 kCAD and watch where a tiny value can still live. Packed charts are kind to the long tail — until there are hundreds of them.

**Common mistakes:**

- **Four levels of sunburst.** Rings get too thin to read. Two or three levels pack well; deeper hierarchies belong in a tidy tree or several views.
- **Comparing angles as if they were bars.** Sunburst angles and circle areas are *roughly* comparable, never precisely. If exact ranking matters, use a [bar chart](Diagrams-Charts) beside it.
- **Negative or missing values.** Packing is *parts of a whole* — a negative cost has no honest slice. Clean the data first (and remember DDN's missing/null/undecided states: a hole is not a zero).
- **Hiding the small stuff.** A thousand tiny rectangles become noise. Roll the tail into an "Other" path — it's data work, one line per record.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [governance & responsibility kinds](Ref-Kinds-Governance) · [concept & model kinds](Ref-Kinds-Concept) · [structural relations (cardinality marks)](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Trees](Diagrams-Trees) · [Charts](Diagrams-Charts) · [Statistical charts](Diagrams-Charts-Statistical) · [Dashboards](Diagrams-Dashboards)

---

Applies to DDN 0.7.x.

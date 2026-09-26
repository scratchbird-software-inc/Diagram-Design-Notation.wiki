# Statistical charts — which chart tells which story

The [first charts page](Diagrams-Charts) covered bars, lines and pies — comparing amounts. This page is about a different question: **how are the numbers spread out?** DDN draws the whole statistical family — histogram, box plot, violin, density, Q-Q, heatmap and friends — and picking the right one is half the skill.

![A histogram: response times grouped into bins](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-histogram-1.svg)

## 1. What they are

Statistical charts take a pile of individual measurements (30 response times, 12 shift lengths) and draw their *shape*: where they cluster, how far they spread, whether anything weird sticks out. You're not comparing categories anymore — you're meeting the distribution.

## 2. What they're for

Averages lie by omission. Two services can average 60 ms while one is steady and the other swings from 30 to 150 ms. Statistical charts expose that difference, which is usually the difference between "fine" and "paged at 3 a.m.". They're how you check assumptions (is this data even roughly normal?), spot outliers worth a story, and compare the *spread* of two groups rather than their centres.

## 3. Why these and not others — the field guide

| Question | Chart | Why |
| --- | --- | --- |
| Where do values cluster? | **Histogram** | Bins counts into bars; the shape (bell, skew, two humps) is instantly visible |
| Compare spreads of 2–6 groups? | **Box plot** | Median, quartiles and whiskers side by side; outliers get their own dots |
| Same, but show the shape too? | **Violin** | A box plot wearing a density curve — shows the two-hump case a box plot hides |
| Smooth curve of one distribution? | **Density** | A smoothed histogram; lovely shape, but the smoothing can invent detail |
| Is this data ~normal? | **Q-Q plot** | Points on the diagonal = normal-ish; systematic curves = specific kinds of not |
| Two numbers per thing, as a grid? | **Heatmap** | Colour encodes a third value over an ×/y grid — patterns by hour and endpoint |

Still "which is biggest"? That's the [basic charts page](Diagrams-Charts). Connections, not numbers? [Networks](Diagrams-Networks).

## 4. Example use cases

- **Response times by service:** histogram, density, Q-Q, box plot, violin and more of *the same 30 measurements* ([live distribution charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/62-distribution-charts.ddn&mode=explore) — flip the views and watch one dataset tell six stories).
- **Requests by hour and endpoint:** the heatmap that finds the noisy corner ([live grid charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/64-grid-charts.ddn&mode=explore)).
- **Shift lengths on two production lines:** the box plot below — same average, different spread.
- **Manufacturing checks:** Q-Q to ask "is this measurement stable enough for the control limits we assumed?"

## 5. Meet the symbols

**The bin (histogram).** A bar covering a range of values; its height is how many measurements fell in. `bin_count: 8` chooses the resolution — too few hides shape, too many invents noise. The honest rule: try two or three bin counts before concluding anything.

**The box (box plot).** The box spans the middle 50% of values; the line inside is the median (the middle measurement); the whiskers reach to the typical extremes; dots beyond are outliers. One box is a summary; two boxes side by side is an argument — "line A's middle is fine but its tail is scary".

**The violin.** The box plot's summary plus a mirrored density outline. Wide where values pile up, narrow where they're rare — it shows *where* in the range the mass sits, including double peaks a box plot smooths away.

**The density curve.** A smoothed estimate of "how likely is each value". Great shapes; remember it's an *estimate* — the curve can bulge where no data exists.

**The Q-Q diagonal.** Each point plots your data's quantiles against a perfect normal distribution's. Points hugging the line → normal-ish. An S-curve → heavier tails than normal (outliers are *more* likely than the bell curve says — often the real finding).

**The heat cell.** Rows and columns are two categories (hour × endpoint); colour intensity is the value. Heatmaps trade precision for pattern-spotting — you find *where* to look, then look.

## 6. Make it yourself

Shift lengths on two lines as a box plot — one with a long tail, one steady. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.charts.stat";

// Shift lengths on two lines: a box plot compares spreads, not just averages.
data shifts {
    object a1 "Line A #1" { kind: record; x_record: { line: "A", hours: 7.2, unit: "h" }; }
    object a2 "Line A #2" { kind: record; x_record: { line: "A", hours: 7.8, unit: "h" }; }
    object a3 "Line A #3" { kind: record; x_record: { line: "A", hours: 8.0, unit: "h" }; }
    object a4 "Line A #4" { kind: record; x_record: { line: "A", hours: 8.1, unit: "h" }; }
    object a5 "Line A #5" { kind: record; x_record: { line: "A", hours: 8.4, unit: "h" }; }
    object a6 "Line A #6" { kind: record; x_record: { line: "A", hours: 9.6, unit: "h" }; }
    object b1 "Line B #1" { kind: record; x_record: { line: "B", hours: 6.8, unit: "h" }; }
    object b2 "Line B #2" { kind: record; x_record: { line: "B", hours: 7.0, unit: "h" }; }
    object b3 "Line B #3" { kind: record; x_record: { line: "B", hours: 7.1, unit: "h" }; }
    object b4 "Line B #4" { kind: record; x_record: { line: "B", hours: 7.3, unit: "h" }; }
    object b5 "Line B #5" { kind: record; x_record: { line: "B", hours: 7.4, unit: "h" }; }
    object b6 "Line B #6" { kind: record; x_record: { line: "B", hours: 7.5, unit: "h" }; }
}

view shift_spread "Shift lengths / box plot" {
    data: [@shifts];
    projection { kind: chart; profile: "chart.boxplot@1"; records: [@shifts.a1, @shifts.a2, @shifts.a3, @shifts.a4, @shifts.a5, @shifts.a6, @shifts.b1, @shifts.b2, @shifts.b3, @shifts.b4, @shifts.b5, @shifts.b6]; mark: boxplot; x: "x_record.line"; y: "x_record.hours"; unit: "h"; width: 900px; height: 620px; }
    publication { size: content; fit: none; }
}
```

[Try the full distribution gallery live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/62-distribution-charts.ddn&mode=explore)

**Gentle next steps:**

1. **Change the mark.** `boxplot` → `violin`, then `beeswarm` (every point drawn, dodged sideways). Same records — which version would convince *your* team line A has a problem?
2. **Move the outlier.** Change `a6` from 9.6 to 8.3 and watch line A's whisker shrink. One measurement changed the whole story — that's why outliers get their own dots.
3. **Ask the normal question.** Open the [live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/62-distribution-charts.ddn&mode=explore), flip to the Q-Q view, and read the S-curve: are those response times heavier-tailed than normal?

**Common mistakes:**

- **Reporting only the average.** This entire page exists because of that one habit. Add a spread picture to anything that matters.
- **Tiny samples, big claims.** A box plot of four points is theatre. Statistical charts want dozens of measurements; with five, list them instead.
- **Bin shopping.** Trying bin counts until the histogram "looks right" is drawing the conclusion first. Pick a sensible default and report what it shows.
- **Treating the density curve as data.** It's a smooth *estimate*. Peaks near the edges of the data are especially untrustworthy.
- **Heatmap rainbows.** Colour intensity should map to value monotonically; if you can't say "darker means more", recalibrate in the appearance drawer.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [analytics & reporting kinds](Ref-Kinds-Analytics) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Charts (basics)](Diagrams-Charts) · [Packed trees](Diagrams-Trees-Packed) · [Dashboards](Diagrams-Dashboards) · [Decision tables](Diagrams-Decision-tables)

---

Applies to DDN 0.7.x.

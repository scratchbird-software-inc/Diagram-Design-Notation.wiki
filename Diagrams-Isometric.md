# Isometric charts — the 3D look, with data in the heights

## 1. What it is

An isometric chart is a regular chart standing up: bars become towers, pies become cakes, and the *thickness* of everything can carry a number. Two numbers per row instead of one — height for the value, depth for the load.

![Isometric bars: height for value, extrusion depth from data](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/iso/iso_bar.svg)

## 2. What it's for

Two honest jobs. First, **dashboards with presence**: an iso bar chart on a wall monitor reads from across the room in a way flat bars don't. Second — the genuinely useful trick — **a second data channel**: `depth: "x_record.load"` extrudes each mark by another field, so one glance shows throughput (height) *and* current load (depth) per tier. Height and depth moving independently is a story a flat chart needs two panels to tell.

(There's a third job people actually use it for — making the demo look great. No shame; just know which job you're doing.)

## 3. Why this one and not another one

- **Iso vs flat chart:** if precision matters, flat wins — 3D angles make exact comparison harder. Iso is for *impression plus a second channel*, not for reading values to three digits.
- **Iso chart vs iso architecture:** if the *connections* between things matter, use the [isometric architecture view](Diagrams-Architecture-Advanced) instead — nodes as buildings, lines on the ground plane. If only the values matter, that's this page.
- **Iso depth vs a second series:** depth-from-data replaces the grouped-bar "compare two numbers per category" pattern with one solid object. Fewer things to read, if the audience can handle 3D.
- **Never for print-heavy docs:** iso reads worst exactly where flat reads best (small, grayscale, photocopied).

## 4. Example use cases

- **Tier throughput with live load:** bars grow in both directions as a host refreshes the data ([live iso charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/72-iso-charts.ddn&mode=explore) · [live load monitor embed](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/iso-load-monitor.html)).
- **Share of capacity as an iso pie or donut** ([live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/72-iso-charts.ddn&mode=explore) — flip the views).
- **Two production lines by quarter:** a grouped multi-series bar with iso depth ([live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/72-iso-charts.ddn&mode=explore) — "iso multi-series bar").
- **A skyline of platform tiers:** nodes as buildings ([iso architecture](Diagrams-Architecture-Advanced)).

## 5. Meet the symbols

**The extruded mark.** Any chart view gains depth with `iso: true`. The mark keeps its normal meaning (bar = value, pie = share) — the 3D is a coat, not a new language.

**The depth.** Two flavours: a fixed `depth: 22px` dresses the whole chart evenly; `depth: "x_record.load"` binds thickness to a field in each record — the chart-binding idiom, so a host calling `replaceData` grows and shrinks buildings on every tick. Per-object `depth:` overrides the view default, which is how the iso architecture skyline gets uneven towers.

**The transition.** When data refreshes, depth changes animate with a short (≤300 ms) transition — the eye follows what changed instead of re-reading the whole scene. Small detail, big difference on a live monitor.

**ddn-iso, unscarily.** The extrusion is an optional module: one extra script (`ddn-iso.js`) for embeds; the tool and CLI already include it. Without it you don't get a crash or a silent flat chart — you get a visible placeholder with a coded `DDN-E010` message naming what's missing. "Optional" never means "quietly wrong".

**The honest-2D core.** Routing and layout are computed flat and *then* tilted. Nothing is faked in 3D — which is why your flat-chart instincts (axis = value, zero at the bottom) still apply.

## 6. Make it yourself

A tiny tier chart with data-bound depth — value as height, load as thickness. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.iso.tiers";

// Two numbers per tier: value as bar height, load as extrusion depth.
data tiers {
    object web "Web" { kind: record; x_record: { tier: "Web", value: 420, load: 26, unit: "req/s" }; }
    object api "API" { kind: record; x_record: { tier: "API", value: 610, load: 34, unit: "req/s" }; }
    object db "Database" { kind: record; x_record: { tier: "Database", value: 380, load: 18, unit: "req/s" }; }
}

view tier_towers "Tiers / iso bars with load depth" {
    data: [@tiers];
    projection { kind: chart; profile: "chart.basic@1"; records: [@tiers.web, @tiers.api, @tiers.db]; mark: bar; x: "x_record.tier"; y: "x_record.value"; unit: "req/s"; iso: true; depth: "x_record.load"; width: 900px; height: 620px; }
    publication { size: content; fit: none; overflow: error; minimum_text: 8pt; }
}
```

[Try all the iso chart flavours live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/72-iso-charts.ddn&mode=explore) (bar, pie, donut, area, treemap, multi-series)

**Gentle next steps:**

1. **Flatten it.** Remove `iso: true` and the depth, and Apply — same numbers, ordinary bars. Which version would survive being printed on the office printer?
2. **Swap the channels.** Make `load` the height and `value` the depth. Which reading is more natural for *your* audience?
3. **Drive it live.** Open the [load monitor embed](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/iso-load-monitor.html), then read its source: a timer, `replaceData`, re-render. Three moving parts, that's all "live" is.

**Common mistakes:**

- **3D as a persuasion device.** Depth makes big things look bigger. If a flat bar would end the argument, don't reach for the skyline.
- **Depth without meaning.** A fixed depth is decoration (fine for a poster); a data-bound depth is information. Don't mix the two stories in one chart.
- **Tiny multiples in iso.** Extrusion eats space. Past six or eight bars, iso charts crowd fast — go flat or go bigger.
- **Forgetting the fallback.** If you embed iso charts, load `ddn-iso.js` — or budget time to explain the (very clear) `DDN-E010` placeholder to your users.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [deployment & infrastructure kinds](Ref-Kinds-Deployment) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Architecture — deployment and isometric](Diagrams-Architecture-Advanced) · [Charts](Diagrams-Charts) · [Dashboards](Diagrams-Dashboards) · [Maps](Diagrams-Maps)

---

Applies to DDN 0.7.x.

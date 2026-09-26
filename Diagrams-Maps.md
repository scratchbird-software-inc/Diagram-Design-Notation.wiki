# Maps — choropleths and symbol maps

## 1. What they are

A map diagram puts numbers *where they happened*. A **choropleth** paints regions (countries, provinces) by value — darker means more. A **symbol map** leaves the geography alone and drops sized or coloured marks at locations. If the place is the point, you want a map.

![A world choropleth: countries shaded by an adoption index](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/geo-choropleth-1.svg)

## 2. What they're for

Maps answer "**where?**" — the question bars and lines can't. An adoption index of 86 means one thing averaged over a spreadsheet; painted on a map it becomes "strong here, weak there, and look at the cluster". Symbol maps do the same for *points*: earthquake catalogues, store locations, delivery delays by depot. Geography is the one context everyone in the room already shares.

## 3. Why this one and not another one

- **Choropleth vs symbol map:** choropleths colour *regions you have values for* (rates per country); symbol maps mark *places where things are* (events, sites). Colouring whole countries when you mean three cities is the classic overclaim — the symbol map says it honestly.
- **Map vs bar chart:** if the *ranking* matters more than the *where*, a [bar chart](Diagrams-Charts) wins — maps are bad at precise comparison and great at pattern and place.
- **Map vs packed tree:** both show part-whole, but only the map carries "next to" and "far from".
- **A warning, not a type:** choropleths of *raw counts* mostly redraw population. Map rates and densities (per capita, per km²) unless the count itself is the story.

## 4. Example use cases

- **An adoption index by country** on a world outline ([live choropleth](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/67-geo-choropleth.ddn&mode=explore)).
- **A seismic catalogue:** quakes as sized dots at their epicentres ([live symbol map](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/68-geo-symbols.ddn&mode=explore)).
- **Map projections compared:** the same outline through different lenses ([live projections example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/69-geo-projections.ddn&mode=explore)).
- **Ticket sales by province:** choropleth of sales *per capita* — see the warning above.

## 5. Meet the symbols

**The outline.** The geography itself comes from a data file — `geography: "assets/geo/world-110m.json"`, a world outline that ships with the project. Your records join to it by feature id (the ISO numeric country code: `"124"` is Canada). No magic: ids in the records must match ids in the outline.

**The shade (choropleth).** Colour intensity encodes `value:` across the regions you listed. Regions with no record stay unshaded — an honest gap, not a zero (DDN's missing-is-not-null rule applies on maps too).

**The symbol (symbol map).** A mark at a longitude/latitude, sized or coloured by value. Overlap is the symbol map's tax on dense areas — worth it, because each mark is one real thing in one real place.

**The projection (the other meaning).** Flattening a globe always distorts *something* — area, shape, distance. `method: equalEarth` keeps areas honest (Greenland stops pretending to be Africa-sized), which is why it's the default for choropleths of *amounts*.

**ddn-geo, unscarily.** Map rendering is an optional module: one extra script (`ddn-geo.js`) for embeds; the tool and CLI already include it. Leave it out and your map doesn't crash or silently vanish — you get a visible placeholder with a coded `DDN-E010` note saying exactly what's missing. Optional means *skippable*, never *sneaky*.

## 6. Make it yourself

An invented "hockey fandom index" by country, painted on the world outline. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply — the tool bundles the same world outline the example uses:

```
ddn "0.5";
module "wiki.maps.fans";

// One invented number per country, painted onto a world outline.
data fans {
    object c124 "Canada" { kind: record; x_record: { id: "124", value: 95, unit: "index" }; }
    object c840 "United States" { kind: record; x_record: { id: "840", value: 70, unit: "index" }; }
    object c752 "Sweden" { kind: record; x_record: { id: "752", value: 88, unit: "index" }; }
    object c246 "Finland" { kind: record; x_record: { id: "246", value: 90, unit: "index" }; }
    object c643 "Russia" { kind: record; x_record: { id: "643", value: 75, unit: "index" }; }
    object c156 "China" { kind: record; x_record: { id: "156", value: 40, unit: "index" }; }
    object c392 "Japan" { kind: record; x_record: { id: "392", value: 55, unit: "index" }; }
    object c036 "Australia" { kind: record; x_record: { id: "036", value: 62, unit: "index" }; }
    object c076 "Brazil" { kind: record; x_record: { id: "076", value: 48, unit: "index" }; }
}

view fan_map "Hockey fandom (invented) / choropleth" {
    data: [@fans];
    projection { kind: geo; profile: "geo.choropleth@1"; records: [@fans.c124, @fans.c840, @fans.c752, @fans.c246, @fans.c643, @fans.c156, @fans.c392, @fans.c036, @fans.c076]; mark: choropleth; geography: "assets/geo/world-110m.json"; method: equalEarth; x: "x_record.id"; value: "x_record.value"; unit: "index"; width: 1000px; height: 620px; }
    publication { size: content; fit: none; overflow: error; minimum_text: 8pt; }
}
```

[Try the choropleth live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/67-geo-choropleth.ddn&mode=explore) · [Try the symbol map live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/68-geo-symbols.ddn&mode=explore)

**Gentle next steps:**

1. **Add a country.** Add South Africa (`"710"`) at 35 and Apply — one record, one newly shaded region. The join key is doing all the work.
2. **Break the join.** Change `"124"` to `"CA"` and Apply: Canada quietly un-shades, because the outline knows numbers, not letters. (A gap, not an error — now you know why ids matter.)
3. **Compare projections.** Open the [projections example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/69-geo-projections.ddn&mode=explore) and flip views: which projection would you choose for *areas*, and which for a flight map?

**Common mistakes:**

- **Mapping raw counts.** A choropleth of totals is mostly a population map. Normalize (per capita, per customer, per km²) or say plainly why you didn't.
- **Colouring regions you don't have data for.** Unshaded must mean *unknown*, never *zero*. Readers can't tell the difference unless you keep it straight.
- **Too many colour steps.** Five to seven shades is the readable limit; twenty steps is a screensaver.
- **Symbol maps for regional stats.** If your data is per province, you want a choropleth of provinces, not dots at capital cities — dots imply *point* events.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [data structure kinds](Ref-Kinds-Data) · [analytics & reporting kinds](Ref-Kinds-Analytics) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Charts](Diagrams-Charts) · [Isometric](Diagrams-Isometric) · [Packed trees](Diagrams-Trees-Packed) · [Dashboards](Diagrams-Dashboards)

---

Applies to DDN 0.7.x.

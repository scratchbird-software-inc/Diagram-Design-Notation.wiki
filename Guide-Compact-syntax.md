# Compact syntax — the same diagram, fewer keystrokes

DDN has a quiet superpower: several **shorter ways to write the exact same thing**. Every compact form *desugars* — the parser expands it into the same canonical declarations — so the rendered SVG is **byte-identical** to the verbose version. Compactness is an author choice, never a different meaning. (We checked: the two example files below render to literally the same bytes.)

Why learn it? Less typing, sure — but mostly **less repetition to read**. The shape of your data shows through when the boilerplate gets out of the way.

## The five forms, on one example

### 1. Typed declarations

Any registry kind word can be the declaration keyword, instead of `object … { kind: table; }`:

```
table customer "Customer" { … }     ≡ object customer "Customer" { kind: table; … }
```

One rule: don't *also* write `kind:` in the body — that's a duplicate (`DDN011`). Dotted extension kinds (`flow.start`) mostly keep the explicit form; some declare short aliases. Kind words are contextual — an object *named* `table` still parses fine.

### 2. Contextual members

Inside `fields { }` the word `field` is optional:

```
fields { customer_id { key: primary; } name; }
≡ fields { field customer_id { key: primary; } field name; }
```

### 3. Verb relations

A relationship kind can lead the declaration, with crow's-foot marks in brackets:

```
ref places "places" @customer [one] -> @purchase [zeromany] { enforcement: database; }
≡ relation places "places" @customer -> @purchase { kind: ref; source_mark: one; target_mark: zeromany; enforcement: database; }
```

Brackets are optional per side — an omitted bracket omits that mark (it's never defaulted in for you).

### 4. View headers

The common case "draw this data block with this profile" fits in the view's first line:

```
view erd "Sales ERD": @sales as "erd.crowfoot@1" { publication { size: content; fit: none; overflow: error; } }
≡ view erd "Sales ERD" { data: [@sales]; projection { kind: graph; profile: "erd.crowfoot@1"; } publication { … } }
```

The versioned profile string uniquely implies the projection kind; the body still merges extra options normally.

### 5. Keyed `records` blocks — the big saver

Charts and dashboards live on records, and records are boilerplate-heavy. A `records` block declares the columns once:

```
records practice {
    columns: day, minutes, unit;
    label_column: day;
    row mon: "Mon", 20, "min";
    row tue: "Tue", 35, "min";
}
```

Each `row` is exactly `object mon "Mon" { kind: record; x_record: { day: "Mon", minutes: 20, unit: "min" }; }`. Bonus: row ids double as the record keys for [live refresh](Guide-Live-data) — author refresh-target data as `records` blocks and the two features snap together.

## Measured savings (yes, we measured)

Two complete files, both rendered with the CLI, SVG compared byte-for-byte — identical output:

- **ERD file** (2 tables, 1 relation, 1 view): 682 → 455 chars = **33.3% smaller** using forms 1–4.
- **Records block** (5 rows): 473 → 232 chars = **51.0% smaller** using form 5. (The feature's own release notes quote 50.2% on their corpus — same ballpark, different data.)

Savings grow with repetition: twenty rows save far more than five.

## The complete compact example

Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply — then try rewriting one form back to verbose and watch the picture not change:

```
ddn "0.5";
module "wiki.compact.demo";

data sales {
    table customer "Customer" {
        fields { customer_id { key: primary; } name; }
    }
    table purchase "Purchase" {
        fields { purchase_id { key: primary; } customer_id; }
    }
    ref places "places" @customer [one] -> @purchase [zeromany] { enforcement: database; }
}

view erd "Sales ERD": @sales as "erd.crowfoot@1" {
    publication { size: content; fit: none; overflow: error; }
}
```

And the records version, complete:

```
ddn "0.5";
module "wiki.records.demo";

records practice {
    columns: day, minutes, unit;
    label_column: day;
    row mon: "Mon", 20, "min";
    row tue: "Tue", 35, "min";
    row wed: "Wed", 15, "min";
    row thu: "Thu", 40, "min";
    row fri: "Fri", 25, "min";
}

view chart "Practice" {
    data: [@practice];
    projection { kind: chart; profile: "chart.basic@1"; records: [@practice.mon, @practice.tue, @practice.wed, @practice.thu, @practice.fri]; mark: bar; x: "x_record.day"; y: "x_record.minutes"; unit: "min"; width: 900px; height: 560px; }
    publication { size: content; fit: none; }
}
```

[Try a records-driven chart live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/12-nested-fields.ddn&mode=explore) · [Try presets and typed forms live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/74-reusable-presets.ddn&mode=explore)

## When *not* to go compact

- **Teaching files and first drafts** — verbose makes every property visible. The examples in this wiki mostly stay verbose on purpose.
- **When only one or two rows exist** — a records block for two rows costs more ceremony than it saves.
- **Mixed teams** — compact forms are additive; files can mix both freely. Use what reads best line by line. The normalizer never rewrites one form into the other, so your choice is respected forever.

**Common mistakes:**

- `kind:` repeated after a typed declaration (`table customer { kind: table; }` → `DDN011`). Pick one.
- Expecting an omitted `[bracket]` to default a mark — it *omits* the property. Nothing is implied.
- A row with the wrong column count → a coded parse error naming the row and the expected/actual counts (`DDN-E016`). Count commas.
- `row` bodies carrying properties beyond the columns — keep rows data-only; extra structure belongs in canonical objects.

## Where next

- [Reuse](Guide-Reuse) — the other way to kill repetition: templates instead of shorthand.
- [Live data](Guide-Live-data) — why `records` row ids matter at refresh time.
- [Syntax summary](Ref-Syntax-summary) — the one-page cheat sheet.

---

Applies to DDN 0.7.x.

# Reference — Lineage & derivation relations

Lineage relations say *where this came from*: derives from, aggregates, joins, filters, masks. They answer the auditor’s favourite question — “says who?” — by tracing a number back to its sources. Lineage reads backwards along the arrows: start at the report, walk to the raw data.

This page lists every **Lineage** relation in DDN — 11 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Lineage relations end in a **filled arrow** pointing the way derivation flows (source → derived). No cardinality marks. Labels name the transformation when it isn’t obvious (“daily rollup”, “PII masked”).

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [derives into (`derives`)](#derives-into-derives)
- [generates (`generates`)](#generates-generates)
- [used as input by (`consumed`)](#used-as-input-by-consumed)
- [aggregates into (`aggregates`)](#aggregates-into-aggregates)
- [contributes to join result (`joins`)](#contributes-to-join-result-joins)
- [filters into (`filters`)](#filters-into-filters)
- [masks into (`masks`)](#masks-into-masks)
- [trains (`train`)](#trains-train)
- [computes feature into (`feature`)](#computes-feature-into-feature)
- [contributes to report (`report`)](#contributes-to-report-report)
- [parent of (`family.parent_of`)](#parent-of-familyparent_of)

---

### derives into (`derives`)

![What the “derives into” line looks like](assets/relations/derives.svg)

**What it means.** Upstream data to derived data; opposite to the spelling of prov:wasDerivedFrom. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// derives into (derives) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "derives into" @from_side -> @to_side {
        kind: derives;
    }
}

view picture "derives into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### generates (`generates`)

![What the “generates” line looks like](assets/relations/generates.svg)

**What it means.** Activity or execution to produced entity/data artifact. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// generates (generates) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "generates" @from_side -> @to_side {
        kind: generates;
    }
}

view picture "generates" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### used as input by (`consumed`)

![What the “used as input by” line looks like](assets/relations/consumed.svg)

**What it means.** Data entity to activity or execution that used it. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// used as input by (consumed) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "used as input by" @from_side -> @to_side {
        kind: consumed;
    }
}

view picture "used as input by" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### aggregates into (`aggregates`)

![What the “aggregates into” line looks like](assets/relations/aggregates.svg)

**What it means.** Fine-grained inputs to an explicitly defined aggregate output. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// aggregates into (aggregates) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "aggregates into" @from_side -> @to_side {
        kind: aggregates;
    }
}

view picture "aggregates into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### contributes to join result (`joins`)

![What the “contributes to join result” line looks like](assets/relations/joins.svg)

**What it means.** Each upstream source to the join result or join activity. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// contributes to join result (joins) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "contributes to join result" @from_side -> @to_side {
        kind: joins;
    }
}

view picture "contributes to join result" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### filters into (`filters`)

![What the “filters into” line looks like](assets/relations/filters.svg)

**What it means.** Input to a restricted output with predicate metadata. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// filters into (filters) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "filters into" @from_side -> @to_side {
        kind: filters;
    }
}

view picture "filters into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### masks into (`masks`)

![What the “masks into” line looks like](assets/relations/masks.svg)

**What it means.** Unmasked input to a transformed output under a named policy. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// masks into (masks) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "masks into" @from_side -> @to_side {
        kind: masks;
    }
}

view picture "masks into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### trains (`train`)

![What the “trains” line looks like](assets/relations/train.svg)

**What it means.** Training data or training activity to the resulting model artifact. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// trains (train) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "trains" @from_side -> @to_side {
        kind: train;
    }
}

view picture "trains" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### computes feature into (`feature`)

![What the “computes feature into” line looks like](assets/relations/feature.svg)

**What it means.** Source representation to derived feature representation. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// computes feature into (feature) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "computes feature into" @from_side -> @to_side {
        kind: feature;
    }
}

view picture "computes feature into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### contributes to report (`report`)

![What the “contributes to report” line looks like](assets/relations/report.svg)

**What it means.** Source dataset or metric to a reporting output. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// contributes to report (report) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "contributes to report" @from_side -> @to_side {
        kind: report;
    }
}

view picture "contributes to report" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### parent of (`family.parent_of`)

![What the “parent of” line looks like](assets/relations/family-parent_of.svg)

**What it means.** parent of. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// parent of (family.parent_of) between two elements.
data demo {
    object from_side "From" { kind: "family.person"; }
    object to_side "To" { kind: "family.person"; }
    relation shows "parent of" @from_side -> @to_side {
        kind: "family.parent_of";
    }
}

view picture "parent of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

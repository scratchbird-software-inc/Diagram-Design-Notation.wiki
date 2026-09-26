# Reference — Analytics & reporting kinds

These kinds are the vocabulary of the reporting world: facts, dimensions, cubes, metrics, dashboards, data products. They describe *analytic roles* — a fact table is a role a dataset plays, with a grain and measures — not a particular vendor’s feature. Use them for star schemas, metric layers and "where does this number come from?" diagrams.

This page lists every **Analytics** element kind in DDN — 12 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Dashboards](Diagrams-Dashboards) · [Charts](Diagrams-Charts) · [Matrices](Diagrams-Matrices). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Fact representation (`fact`)](#fact-representation-fact)
- [Dimension representation (`dimension`)](#dimension-representation-dimension)
- [Bridge representation (`bridge`)](#bridge-representation-bridge)
- [Cube / analytic model (`cube`)](#cube-/-analytic-model-cube)
- [Semantic model (`semantic_model`)](#semantic-model-semantic_model)
- [Metric definition (`metric`)](#metric-definition-metric)
- [Report (`report`)](#report-report)
- [Dashboard (`dashboard`)](#dashboard-dashboard)
- [Data product (`data_product`)](#data-product-data_product)
- [Feature definition / feature view (`feature`)](#feature-definition-/-feature-view-feature)
- [Model artifact (`model_artifact`)](#model-artifact-model_artifact)
- [Extract / export definition (`export`)](#extract-/-export-definition-export)

---

### Fact representation (`fact`)

![The Fact representation symbol](assets/kinds/fact.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An analytic role with declared grain and measures; does not imply a datatype.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Fact representation (fact) on its own, drawn by the default graph view.
data demo {
    object example "Fact representation" { kind: fact; }
}

view picture "Fact representation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Dimension representation (`dimension`)

![The Dimension representation symbol](assets/kinds/dimension.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An analytic role with business keys, hierarchies and change policy.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Dimension representation (dimension) on its own, drawn by the default graph view.
data demo {
    object example "Dimension representation" { kind: dimension; }
}

view picture "Dimension representation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Bridge representation (`bridge`)

![The Bridge representation symbol](assets/kinds/bridge.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An explicit many-to-many or association representation in an analytic design.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Bridge representation (bridge) on its own, drawn by the default graph view.
data demo {
    object example "Bridge representation" { kind: bridge; }
}

view picture "Bridge representation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Cube / analytic model (`cube`)

![The Cube / analytic model symbol](assets/kinds/cube.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A multidimensional analytical representation with measures and dimensions.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Cube / analytic model (cube) on its own, drawn by the default graph view.
data demo {
    object example "Cube / analytic model" { kind: cube; }
}

view picture "Cube / analytic model" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Semantic model (`semantic_model`)

![The Semantic model symbol](assets/kinds/semantic_model.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A consumer-facing model of dimensions, metrics and relationships.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Semantic model (semantic_model) on its own, drawn by the default graph view.
data demo {
    object example "Semantic model" { kind: semantic_model; }
}

view picture "Semantic model" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Metric definition (`metric`)

![The Metric definition symbol](assets/kinds/metric.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named measurement with grain, formula and filters.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Metric definition (metric) on its own, drawn by the default graph view.
data demo {
    object example "Metric definition" { kind: metric; }
}

view picture "Metric definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Report (`report`)

![The Report symbol](assets/kinds/report.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A defined information output and its parameter or data dependencies.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Report (report) on its own, drawn by the default graph view.
data demo {
    object example "Report" { kind: report; }
}

view picture "Report" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Dashboard (`dashboard`)

![The Dashboard symbol](assets/kinds/dashboard.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A group of information views with freshness and ownership metadata.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Dashboard (dashboard) on its own, drawn by the default graph view.
data demo {
    object example "Dashboard" { kind: dashboard; }
}

view picture "Dashboard" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data product (`data_product`)

![The Data product symbol](assets/kinds/data_product.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A published data offering with owner, interfaces, contracts and consumers.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data product (data_product) on its own, drawn by the default graph view.
data demo {
    object example "Data product" { kind: data_product; }
}

view picture "Data product" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Feature definition / feature view (`feature`)

![The Feature definition / feature view symbol](assets/kinds/feature.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A feature representation with entity keys, event time and computation scope.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Feature definition / feature view (feature) on its own, drawn by the default graph view.
data demo {
    object example "Feature definition / feature view" { kind: feature; }
}

view picture "Feature definition / feature view" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Model artifact (`model_artifact`)

![The Model artifact symbol](assets/kinds/model_artifact.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A versioned learned or computational artifact and its training or input lineage.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Model artifact (model_artifact) on its own, drawn by the default graph view.
data demo {
    object example "Model artifact" { kind: model_artifact; }
}

view picture "Model artifact" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Extract / export definition (`export`)

![The Extract / export definition symbol](assets/kinds/export.svg)

**What it looks like.** Drawn as a titled card in the Analytics family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A defined consumer-oriented output; physical files are separate instances.

**Where it shows up.** diagram pages: [Dashboards](Diagrams-Dashboards), [Charts](Diagrams-Charts), [Matrices](Diagrams-Matrices).

**What you can add.** Everything optional: `description` and `meaning` (the formula or grain in words), `role`, `maturity`, `freshness`-style notes via relations, and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Extract / export definition (export) on its own, drawn by the default graph view.
data demo {
    object example "Extract / export definition" { kind: export; }
}

view picture "Extract / export definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

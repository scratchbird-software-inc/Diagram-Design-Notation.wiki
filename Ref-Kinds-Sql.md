# Reference — Relational (SQL) kinds

These kinds are the vocabulary of a relational database: tables, views, indexes, triggers and friends. They describe *definitions* — the things a `CREATE` statement would make — not the live data inside them. Draw them when the conversation is about schema design, migrations, or explaining a database to someone new.

This page lists every **SQL** element kind in DDN — 20 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [ERD](Diagrams-ERD) · [ERD Notation](Diagrams-ERD-Notation). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Table (`table`)](#table-table)
- [View (`view`)](#view-view)
- [Materialized view (`materialized_view`)](#materialized-view-materialized_view)
- [Foreign / external table (`foreign_table`)](#foreign-/-external-table-foreign_table)
- [Function (`function`)](#function-function)
- [Procedure (`procedure`)](#procedure-procedure)
- [Trigger (`trigger`)](#trigger-trigger)
- [Sequence / identity generator (`sequence`)](#sequence-/-identity-generator-sequence)
- [SQL domain (`sql_domain`)](#sql-domain-sql_domain)
- [SQL user-defined type (`sql_type`)](#sql-user-defined-type-sql_type)
- [Constraint (`constraint`)](#constraint-constraint)
- [Index (`index`)](#index-index)
- [Synonym / database alias (`synonym`)](#synonym-/-database-alias-synonym)
- [Operator (`opr`)](#operator-opr)
- [Package / module (`pkg`)](#package-/-module-pkg)
- [Database extension (`ext`)](#database-extension-ext)
- [Query definition (`qry`)](#query-definition-qry)
- [Database policy object (`pol`)](#database-policy-object-pol)
- [Replication publication (`pub`)](#replication-publication-pub)
- [Replication subscription (`sub`)](#replication-subscription-sub)

---

### Table (`table`)

![The Table symbol](assets/kinds/table.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named relational table definition; no datatype decision is required to draw it.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Table (table) on its own, drawn by the default graph view.
data demo {
    object example "Table" { kind: table; }
}

view picture "Table" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### View (`view`)

![The View symbol](assets/kinds/view.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named query-based representation; does not imply a stored copy.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One View (view) on its own, drawn by the default graph view.
data demo {
    object example "View" { kind: view; }
}

view picture "View" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Materialized view (`materialized_view`)

![The Materialized view symbol](assets/kinds/materialized_view.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A persisted query result with explicit refresh semantics.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Materialized view (materialized_view) on its own, drawn by the default graph view.
data demo {
    object example "Materialized view" { kind: materialized_view; }
}

view picture "Materialized view" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Foreign / external table (`foreign_table`)

![The Foreign / external table symbol](assets/kinds/foreign_table.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A local relational object referring to externally provided data.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Foreign / external table (foreign_table) on its own, drawn by the default graph view.
data demo {
    object example "Foreign / external table" { kind: foreign_table; }
}

view picture "Foreign / external table" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Function (`function`)

![The Function symbol](assets/kinds/function.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Stored or defined callable code; distinguish definition from execution.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Function (function) on its own, drawn by the default graph view.
data demo {
    object example "Function" { kind: function; }
}

view picture "Function" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Procedure (`procedure`)

![The Procedure symbol](assets/kinds/procedure.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named procedure definition with parameters and dependencies.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Procedure (procedure) on its own, drawn by the default graph view.
data demo {
    object example "Procedure" { kind: procedure; }
}

view picture "Procedure" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Trigger (`trigger`)

![The Trigger symbol](assets/kinds/trigger.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A rule or callable definition initiated by a specified database event.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Trigger (trigger) on its own, drawn by the default graph view.
data demo {
    object example "Trigger" { kind: trigger; }
}

view picture "Trigger" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Sequence / identity generator (`sequence`)

![The Sequence / identity generator symbol](assets/kinds/sequence.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An identifier-generating object or generator definition.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Sequence / identity generator (sequence) on its own, drawn by the default graph view.
data demo {
    object example "Sequence / identity generator" { kind: sequence; }
}

view picture "Sequence / identity generator" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### SQL domain (`sql_domain`)

![The SQL domain symbol](assets/kinds/sql_domain.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An implemented constrained type; not the early semantic domain.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One SQL domain (sql_domain) on its own, drawn by the default graph view.
data demo {
    object example "SQL domain" { kind: sql_domain; }
}

view picture "SQL domain" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### SQL user-defined type (`sql_type`)

![The SQL user-defined type symbol](assets/kinds/sql_type.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An implemented scalar, composite, collection or other vendor-supported type.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One SQL user-defined type (sql_type) on its own, drawn by the default graph view.
data demo {
    object example "SQL user-defined type" { kind: sql_type; }
}

view picture "SQL user-defined type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Constraint (`constraint`)

![The Constraint symbol](assets/kinds/constraint.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An enforceable rule definition; state scope, timing and enforcement.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Constraint (constraint) on its own, drawn by the default graph view.
data demo {
    object example "Constraint" { kind: constraint; }
}

view picture "Constraint" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Index (`index`)

![The Index symbol](assets/kinds/index.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An access structure with target, expressions and index method metadata.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Index (index) on its own, drawn by the default graph view.
data demo {
    object example "Index" { kind: index; }
}

view picture "Index" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Synonym / database alias (`synonym`)

![The Synonym / database alias symbol](assets/kinds/synonym.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named indirection to another object where the platform supports it.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Synonym / database alias (synonym) on its own, drawn by the default graph view.
data demo {
    object example "Synonym / database alias" { kind: synonym; }
}

view picture "Synonym / database alias" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Operator (`opr`)

![The Operator symbol](assets/kinds/opr.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named operation over typed operands where supported.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Operator (opr) on its own, drawn by the default graph view.
data demo {
    object example "Operator" { kind: opr; }
}

view picture "Operator" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Package / module (`pkg`)

![The Package / module symbol](assets/kinds/pkg.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A grouping of executable definitions in an applicable SQL dialect.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Package / module (pkg) on its own, drawn by the default graph view.
data demo {
    object example "Package / module" { kind: pkg; }
}

view picture "Package / module" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Database extension (`ext`)

![The Database extension symbol](assets/kinds/ext.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An installed extension definition and its dependency boundary.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Database extension (ext) on its own, drawn by the default graph view.
data demo {
    object example "Database extension" { kind: ext; }
}

view picture "Database extension" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Query definition (`qry`)

![The Query definition symbol](assets/kinds/qry.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A reusable statement, query pattern or named operation definition.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Query definition (qry) on its own, drawn by the default graph view.
data demo {
    object example "Query definition" { kind: qry; }
}

view picture "Query definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Database policy object (`pol`)

![The Database policy object symbol](assets/kinds/pol.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A database-level policy definition, such as a row-access policy.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Database policy object (pol) on its own, drawn by the default graph view.
data demo {
    object example "Database policy object" { kind: pol; }
}

view picture "Database policy object" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Replication publication (`pub`)

![The Replication publication symbol](assets/kinds/pub.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A definition of data offered for replication; not a guarantee of delivery.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Replication publication (pub) on its own, drawn by the default graph view.
data demo {
    object example "Replication publication" { kind: pub; }
}

view picture "Replication publication" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Replication subscription (`sub`)

![The Replication subscription symbol](assets/kinds/sub.svg)

**What it looks like.** Drawn as a titled card in the SQL family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A receiving replication definition with source and application policy.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation).

**What you can add.** Everything optional: `fields { field … { key: primary; datatype: …; nullable: false; domain: @…; default: …; } }` for columns, plus `workload` (oltp/olap/…), `role` (authoritative/derived/…), `maturity`, `description` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Replication subscription (sub) on its own, drawn by the default graph view.
data demo {
    object example "Replication subscription" { kind: sub; }
}

view picture "Replication subscription" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

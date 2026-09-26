# Reference — Namespace & catalog kinds

These kinds are the "where it lives by name" boxes: catalogs, databases, schemas, keyspaces, folders. A namespace is a naming scope, *not* a server — the same schema can be deployed to many hosts. That separation is the whole point: name things here, place them with the deployment kinds.

This page lists every **Namespace** element kind in DDN — 8 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [ERD](Diagrams-ERD) · [Architecture](Diagrams-Architecture). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Catalog / metastore (`catalog`)](#catalog-/-metastore-catalog)
- [Database (`database`)](#database-database)
- [SQL schema (`schema`)](#sql-schema-schema)
- [Keyspace (`keyspace`)](#keyspace-keyspace)
- [Generic namespace (`namespace`)](#generic-namespace-namespace)
- [Project / workspace (`workspace`)](#project-/-workspace-workspace)
- [Folder / prefix (`folder`)](#folder-/-prefix-folder)
- [Metadata registry (`registry`)](#metadata-registry-registry)

---

### Catalog / metastore (`catalog`)

![The Catalog / metastore symbol](assets/kinds/catalog.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named organization or metadata service; platform-specific scope is explicit.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Catalog / metastore (catalog) on its own, drawn by the default graph view.
data demo {
    object example "Catalog / metastore" { kind: catalog; }
}

view picture "Catalog / metastore" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Database (`database`)

![The Database symbol](assets/kinds/database.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A database-level namespace or resource; deployment is separately bound.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Database (database) on its own, drawn by the default graph view.
data demo {
    object example "Database" { kind: database; }
}

view picture "Database" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### SQL schema (`schema`)

![The SQL schema symbol](assets/kinds/schema.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A namespace containing named SQL objects, not a physical server.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One SQL schema (schema) on its own, drawn by the default graph view.
data demo {
    object example "SQL schema" { kind: schema; }
}

view picture "SQL schema" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Keyspace (`keyspace`)

![The Keyspace symbol](assets/kinds/keyspace.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A platform-defined namespace and policy grouping.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Keyspace (keyspace) on its own, drawn by the default graph view.
data demo {
    object example "Keyspace" { kind: keyspace; }
}

view picture "Keyspace" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Generic namespace (`namespace`)

![The Generic namespace symbol](assets/kinds/namespace.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named resolution scope when a more specific kind is not yet chosen.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Generic namespace (namespace) on its own, drawn by the default graph view.
data demo {
    object example "Generic namespace" { kind: namespace; }
}

view picture "Generic namespace" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Project / workspace (`workspace`)

![The Project / workspace symbol](assets/kinds/workspace.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A collaborative or platform organization scope, separate from team ownership.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Project / workspace (workspace) on its own, drawn by the default graph view.
data demo {
    object example "Project / workspace" { kind: workspace; }
}

view picture "Project / workspace" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Folder / prefix (`folder`)

![The Folder / prefix symbol](assets/kinds/folder.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A path or name grouping; not automatically a security or storage boundary.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Folder / prefix (folder) on its own, drawn by the default graph view.
data demo {
    object example "Folder / prefix" { kind: folder; }
}

view picture "Folder / prefix" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Metadata registry (`registry`)

![The Metadata registry symbol](assets/kinds/registry.svg)

**What it looks like.** Drawn as a frame shape in the Namespace family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A catalog of agreed definitions, domains, bindings or contracts.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `platform` and `platform_version` when the platform matters, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Metadata registry (registry) on its own, drawn by the default graph view.
data demo {
    object example "Metadata registry" { kind: registry; }
}

view picture "Metadata registry" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

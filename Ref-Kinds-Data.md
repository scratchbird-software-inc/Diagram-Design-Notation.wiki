# Reference — Data structure kinds

These kinds describe how data is *shaped* — records, documents, arrays, maps, time series, files, buckets. They sit between the business concepts and any one database: a `record` shape can be true of a JSON payload, a table row and a message all at once. Reach for these when the question is "what does this data look like?"

This page lists every **Data** element kind in DDN — 41 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [ERD](Diagrams-ERD) · [Data flow](Diagrams-Data-flow). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Logical dataset (`dataset`)](#logical-dataset-dataset)
- [Record / payload shape (`record`)](#record-/-payload-shape-record)
- [Field / attribute / property (`field`)](#field-/-attribute-/-property-field)
- [Document collection (`collection`)](#document-collection-collection)
- [Embedded document / object (`document`)](#embedded-document-/-object-document)
- [Array / ordered collection (`array`)](#array-/-ordered-collection-array)
- [Map / dictionary (`map`)](#map-/-dictionary-map)
- [Set / unordered collection (`set`)](#set-/-unordered-collection-set)
- [Union / structural variant (`variant`)](#union-/-structural-variant-variant)
- [Property graph / graph dataset (`graph`)](#property-graph-/-graph-dataset-graph)
- [Graph node type (`graph_node`)](#graph-node-type-graph_node)
- [Graph edge type (`graph_edge`)](#graph-edge-type-graph_edge)
- [Key-value collection (`key_value`)](#key-value-collection-key_value)
- [Wide-column family (`wide_column`)](#wide-column-family-wide_column)
- [Time-series dataset (`time_series`)](#time-series-dataset-time_series)
- [File / file object (`file`)](#file-/-file-object-file)
- [File set / table-format dataset (`file_set`)](#file-set-/-table-format-dataset-file_set)
- [Object-storage bucket (`bucket`)](#object-storage-bucket-bucket)
- [Manifest / data-file metadata (`manifest`)](#manifest-/-data-file-metadata-manifest)
- [Search index / collection (`search_index`)](#search-index-/-collection-search_index)
- [Vector collection / index (`vector`)](#vector-collection-/-index-vector)
- [Blob / binary asset (`blob`)](#blob-/-binary-asset-blob)
- [Tensor / multidimensional array (`tensor`)](#tensor-/-multidimensional-array-tensor)
- [RDF dataset / named graph (`rdf`)](#rdf-dataset-/-named-graph-rdf)
- [Data process (`dfd.process`)](#data-process-dfdprocess)
- [Data store (`dfd.store`)](#data-store-dfdstore)
- [External participant (`dfd.external`)](#external-participant-dfdexternal)
- [Object node (`flow.objectnode`)](#object-node-flowobjectnode)
- [Data store (`c4.store`)](#data-store-c4store)
- [Data object (`flow.dataobject`)](#data-object-flowdataobject)
- [Data input (`flow.datainput`)](#data-input-flowdatainput)
- [Data output (`flow.dataoutput`)](#data-output-flowdataoutput)
- [Data store (`flow.datastore`)](#data-store-flowdatastore)
- [Input data (`dmn.inputdata`)](#input-data-dmninputdata)
- [Message type (`soaml.message`)](#message-type-soamlmessage)
- [Operational exchange (`uaf.opexchange`)](#operational-exchange-uafopexchange)
- [Dictionary entry (`uaf.dictionaryentry`)](#dictionary-entry-uafdictionaryentry)
- [Information object (`epk.infoobject`)](#information-object-epkinfoobject)
- [Value type (`orm.valuetype`)](#value-type-ormvaluetype)
- [Variable (`fbd.variable`)](#variable-fbdvariable)
- [Label (`ladder.label`)](#label-ladderlabel)

---

### Logical dataset (`dataset`)

![The Logical dataset symbol](assets/kinds/dataset.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A logical set of records independent of physical placement.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Logical dataset (dataset) on its own, drawn by the default graph view.
data demo {
    object example "Logical dataset" { kind: dataset; }
}

view picture "Logical dataset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Record / payload shape (`record`)

![The Record / payload shape symbol](assets/kinds/record.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A reusable structural definition, separate from a stored dataset.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Record / payload shape (record) on its own, drawn by the default graph view.
data demo {
    object example "Record / payload shape" { kind: record; }
}

view picture "Record / payload shape" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Field / attribute / property (`field`)

![The Field / attribute / property symbol](assets/kinds/field.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A first-class structural member with stable identity and optional type.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Field / attribute / property (field) on its own, drawn by the default graph view.
data demo {
    object example "Field / attribute / property" { kind: field; }
}

view picture "Field / attribute / property" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Document collection (`collection`)

![The Document collection symbol](assets/kinds/collection.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A collection whose members may have explicitly modeled shape variants.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Document collection (collection) on its own, drawn by the default graph view.
data demo {
    object example "Document collection" { kind: collection; }
}

view picture "Document collection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Embedded document / object (`document`)

![The Embedded document / object symbol](assets/kinds/document.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A structured value embedded in another value or record.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Embedded document / object (document) on its own, drawn by the default graph view.
data demo {
    object example "Embedded document / object" { kind: document; }
}

view picture "Embedded document / object" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Array / ordered collection (`array`)

![The Array / ordered collection symbol](assets/kinds/array.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An ordered repeated structure with item definition and cardinality.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Array / ordered collection (array) on its own, drawn by the default graph view.
data demo {
    object example "Array / ordered collection" { kind: array; }
}

view picture "Array / ordered collection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Map / dictionary (`map`)

![The Map / dictionary symbol](assets/kinds/map.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A structure with key and value domains, not a fixed field list.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Map / dictionary (map) on its own, drawn by the default graph view.
data demo {
    object example "Map / dictionary" { kind: map; }
}

view picture "Map / dictionary" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Set / unordered collection (`set`)

![The Set / unordered collection symbol](assets/kinds/set.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A repeated structure with uniqueness and ordering stated explicitly.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Set / unordered collection (set) on its own, drawn by the default graph view.
data demo {
    object example "Set / unordered collection" { kind: set; }
}

view picture "Set / unordered collection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Union / structural variant (`variant`)

![The Union / structural variant symbol](assets/kinds/variant.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Alternative shapes with explicit selection or discriminator rules.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Union / structural variant (variant) on its own, drawn by the default graph view.
data demo {
    object example "Union / structural variant" { kind: variant; }
}

view picture "Union / structural variant" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Property graph / graph dataset (`graph`)

![The Property graph / graph dataset symbol](assets/kinds/graph.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A graph dataset whose node and edge schemas can be shown separately.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Property graph / graph dataset (graph) on its own, drawn by the default graph view.
data demo {
    object example "Property graph / graph dataset" { kind: graph; }
}

view picture "Property graph / graph dataset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Graph node type (`graph_node`)

![The Graph node type symbol](assets/kinds/graph_node.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A node type, labels, properties and identity scope.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Graph node type (graph_node) on its own, drawn by the default graph view.
data demo {
    object example "Graph node type" { kind: graph_node; }
}

view picture "Graph node type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Graph edge type (`graph_edge`)

![The Graph edge type symbol](assets/kinds/graph_edge.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A relationship type that may carry properties and endpoint restrictions.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Graph edge type (graph_edge) on its own, drawn by the default graph view.
data demo {
    object example "Graph edge type" { kind: graph_edge; }
}

view picture "Graph edge type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Key-value collection (`key_value`)

![The Key-value collection symbol](assets/kinds/key_value.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A collection addressed by keys with explicit value shape.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Key-value collection (key_value) on its own, drawn by the default graph view.
data demo {
    object example "Key-value collection" { kind: key_value; }
}

view picture "Key-value collection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wide-column family (`wide_column`)

![The Wide-column family symbol](assets/kinds/wide_column.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A wide-column structure with its key and ordering roles made explicit.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wide-column family (wide_column) on its own, drawn by the default graph view.
data demo {
    object example "Wide-column family" { kind: wide_column; }
}

view picture "Wide-column family" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Time-series dataset (`time_series`)

![The Time-series dataset symbol](assets/kinds/time_series.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A series-oriented representation with identity, time and retention metadata.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Time-series dataset (time_series) on its own, drawn by the default graph view.
data demo {
    object example "Time-series dataset" { kind: time_series; }
}

view picture "Time-series dataset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### File / file object (`file`)

![The File / file object symbol](assets/kinds/file.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An individual data artifact, not a generic folder or storage service.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One File / file object (file) on its own, drawn by the default graph view.
data demo {
    object example "File / file object" { kind: file; }
}

view picture "File / file object" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### File set / table-format dataset (`file_set`)

![The File set / table-format dataset symbol](assets/kinds/file_set.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A logically related group of files, optionally with manifests and metadata.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One File set / table-format dataset (file_set) on its own, drawn by the default graph view.
data demo {
    object example "File set / table-format dataset" { kind: file_set; }
}

view picture "File set / table-format dataset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Object-storage bucket (`bucket`)

![The Object-storage bucket symbol](assets/kinds/bucket.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An object-store namespace or resource; location is modeled separately.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Object-storage bucket (bucket) on its own, drawn by the default graph view.
data demo {
    object example "Object-storage bucket" { kind: bucket; }
}

view picture "Object-storage bucket" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Manifest / data-file metadata (`manifest`)

![The Manifest / data-file metadata symbol](assets/kinds/manifest.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Metadata identifying data files, versions or snapshot contents.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Manifest / data-file metadata (manifest) on its own, drawn by the default graph view.
data demo {
    object example "Manifest / data-file metadata" { kind: manifest; }
}

view picture "Manifest / data-file metadata" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Search index / collection (`search_index`)

![The Search index / collection symbol](assets/kinds/search_index.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A searchable derived or primary representation with its scope stated.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Search index / collection (search_index) on its own, drawn by the default graph view.
data demo {
    object example "Search index / collection" { kind: search_index; }
}

view picture "Search index / collection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Vector collection / index (`vector`)

![The Vector collection / index symbol](assets/kinds/vector.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Vectors with identity, dimensions, metric, model and source linkage metadata.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Vector collection / index (vector) on its own, drawn by the default graph view.
data demo {
    object example "Vector collection / index" { kind: vector; }
}

view picture "Vector collection / index" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Blob / binary asset (`blob`)

![The Blob / binary asset symbol](assets/kinds/blob.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An opaque or externally described binary value or collection.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Blob / binary asset (blob) on its own, drawn by the default graph view.
data demo {
    object example "Blob / binary asset" { kind: blob; }
}

view picture "Blob / binary asset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Tensor / multidimensional array (`tensor`)

![The Tensor / multidimensional array symbol](assets/kinds/tensor.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A dimensional numeric or structured representation with named axes.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Tensor / multidimensional array (tensor) on its own, drawn by the default graph view.
data demo {
    object example "Tensor / multidimensional array" { kind: tensor; }
}

view picture "Tensor / multidimensional array" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### RDF dataset / named graph (`rdf`)

![The RDF dataset / named graph symbol](assets/kinds/rdf.svg)

**What it looks like.** Drawn as a titled card in the Data family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A triple or quad-oriented representation with vocabulary and graph scope.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One RDF dataset / named graph (rdf) on its own, drawn by the default graph view.
data demo {
    object example "RDF dataset / named graph" { kind: rdf; }
}

view picture "RDF dataset / named graph" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data process (`dfd.process`)

![The Data process symbol](assets/kinds/dfd-process.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data process — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `dfd.gane_sarson@1`, `dfd.yourdon@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data process (dfd.process) on its own, drawn by the default graph view.
data demo {
    object example "Data process" { kind: "dfd.process"; }
}

view picture "Data process" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data store (`dfd.store`)

![The Data store symbol](assets/kinds/dfd-store.svg)

**What it looks like.** Drawn as an open-topped data-store shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data store — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `dfd.gane_sarson@1`, `dfd.yourdon@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data store (dfd.store) on its own, drawn by the default graph view.
data demo {
    object example "Data store" { kind: "dfd.store"; }
}

view picture "Data store" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### External participant (`dfd.external`)

![The External participant symbol](assets/kinds/dfd-external.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** External participant — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `dfd.gane_sarson@1`, `dfd.yourdon@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One External participant (dfd.external) on its own, drawn by the default graph view.
data demo {
    object example "External participant" { kind: "dfd.external"; }
}

view picture "External participant" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Object node (`flow.objectnode`)

![The Object node symbol](assets/kinds/flow-objectnode.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Object node — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Object node (flow.objectnode) on its own, drawn by the default graph view.
data demo {
    object example "Object node" { kind: "flow.objectnode"; }
}

view picture "Object node" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data store (`c4.store`)

![The Data store symbol](assets/kinds/c4-store.svg)

**What it looks like.** Drawn as a database cylinder. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data store — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `c4.context@1`, `c4.container@1`, `c4.component@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data store (c4.store) on its own, drawn by the default graph view.
data demo {
    object example "Data store" { kind: "c4.store"; }
}

view picture "Data store" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data object (`flow.dataobject`)

![The Data object symbol](assets/kinds/flow-dataobject.svg)

**What it looks like.** Drawn as a dataobject shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data object — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data object (flow.dataobject) on its own, drawn by the default graph view.
data demo {
    object example "Data object" { kind: "flow.dataobject"; }
}

view picture "Data object" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data input (`flow.datainput`)

![The Data input symbol](assets/kinds/flow-datainput.svg)

**What it looks like.** Drawn as a datainput shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data input — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data input (flow.datainput) on its own, drawn by the default graph view.
data demo {
    object example "Data input" { kind: "flow.datainput"; }
}

view picture "Data input" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data output (`flow.dataoutput`)

![The Data output symbol](assets/kinds/flow-dataoutput.svg)

**What it looks like.** Drawn as a dataoutput shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data output — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data output (flow.dataoutput) on its own, drawn by the default graph view.
data demo {
    object example "Data output" { kind: "flow.dataoutput"; }
}

view picture "Data output" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data store (`flow.datastore`)

![The Data store symbol](assets/kinds/flow-datastore.svg)

**What it looks like.** Drawn as a database cylinder. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Data store — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data store (flow.datastore) on its own, drawn by the default graph view.
data demo {
    object example "Data store" { kind: "flow.datastore"; }
}

view picture "Data store" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Input data (`dmn.inputdata`)

![The Input data symbol](assets/kinds/dmn-inputdata.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Input data — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `dmn.drd@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Input data (dmn.inputdata) on its own, drawn by the default graph view.
data demo {
    object example "Input data" { kind: "dmn.inputdata"; }
}

view picture "Input data" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Message type (`soaml.message`)

![The Message type symbol](assets/kinds/soaml-message.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Message type — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Message type (soaml.message) on its own, drawn by the default graph view.
data demo {
    object example "Message type" { kind: "soaml.message"; }
}

view picture "Message type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Operational exchange (`uaf.opexchange`)

![The Operational exchange symbol](assets/kinds/uaf-opexchange.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Operational exchange — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Operational exchange (uaf.opexchange) on its own, drawn by the default graph view.
data demo {
    object example "Operational exchange" { kind: "uaf.opexchange"; }
}

view picture "Operational exchange" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Dictionary entry (`uaf.dictionaryentry`)

![The Dictionary entry symbol](assets/kinds/uaf-dictionaryentry.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Dictionary entry — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Dictionary entry (uaf.dictionaryentry) on its own, drawn by the default graph view.
data demo {
    object example "Dictionary entry" { kind: "uaf.dictionaryentry"; }
}

view picture "Dictionary entry" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Information object (`epk.infoobject`)

![The Information object symbol](assets/kinds/epk-infoobject.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Information object — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow).

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Information object (epk.infoobject) on its own, drawn by the default graph view.
data demo {
    object example "Information object" { kind: "epk.infoobject"; }
}

view picture "Information object" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Value type (`orm.valuetype`)

![The Value type symbol](assets/kinds/orm-valuetype.svg)

**What it looks like.** Drawn as an ellipse. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Value type — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `orm.basic@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Value type (orm.valuetype) on its own, drawn by the default graph view.
data demo {
    object example "Value type" { kind: "orm.valuetype"; }
}

view picture "Value type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Variable (`fbd.variable`)

![The Variable symbol](assets/kinds/fbd-variable.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Variable — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `fbd.basic@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Variable (fbd.variable) on its own, drawn by the default graph view.
data demo {
    object example "Variable" { kind: "fbd.variable"; }
}

view picture "Variable" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Label (`ladder.label`)

![The Label symbol](assets/kinds/ladder-label.svg)

**What it looks like.** Drawn as a tag shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Label — a data kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [Data flow](Diagrams-Data-flow); profiles such as `ladder.basic@1`.

**What you can add.** Everything optional: `datatype`, `representation`, `shape` (scalar/object/array/map/set/variant), nested `fields { … }`, plus `role`, `workload`, `maturity`, `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Label (ladder.label) on its own, drawn by the default graph view.
data demo {
    object example "Label" { kind: "ladder.label"; }
}

view picture "Label" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

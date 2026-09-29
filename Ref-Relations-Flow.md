# Reference — Flow (data movement) relations

Flow relations say *data moves this way*: read, write, replicate, publish, load, sync. The arrow points the way the bytes travel. A flow says nothing about *how* it moves — mechanism, schedule and guarantees are separate properties, so “replicates” and “replicates every 5 minutes over TLS” are the same line with different notes.

This page lists every **Flow** relation in DDN — 34 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Flow relations end in a **filled arrow** (forward payload movement). Cardinality marks are not allowed here — the line is about movement, not participation. Label the line with what travels (“orders”, “nightly snapshot”).

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [transfers data to (`flow`)](#transfers-data-to-flow)
- [read produces input for (`read`)](#read-produces-input-for-read)
- [writes output to (`write`)](#writes-output-to-write)
- [replicates to (`replicate`)](#replicates-to-replicate)
- [captures changes into (`capture`)](#captures-changes-into-capture)
- [publishes to (`publish`)](#publishes-to-publish)
- [delivers to (`deliver`)](#delivers-to-deliver)
- [extracts into (`extract`)](#extracts-into-extract)
- [loads into (`load`)](#loads-into-load)
- [synchronizes toward (`sync`)](#synchronizes-toward-sync)
- [copies snapshot to (`snapshot`)](#copies-snapshot-to-snapshot)
- [exports to (`export`)](#exports-to-export)
- [imports into (`import`)](#imports-into-import)
- [invalidates cache via (`invalidate`)](#invalidates-cache-via-invalidate)
- [propagates deletion to (`delete`)](#propagates-deletion-to-delete)
- [replays into (`replay`)](#replays-into-replay)
- [restores into (`restore`)](#restores-into-restore)
- [routes rejected data to (`reject`)](#routes-rejected-data-to-reject)
- [Data transfer (`dfd.data`)](#data-transfer-dfddata)
- [Item flow (`sysml.flow`)](#item-flow-sysmlflow)
- [Informs (`epk.infoflow`)](#informs-epkinfoflow)
- [Flow (`idef0.flow`)](#flow-idef0flow)
- [Call (`idef0.call`)](#call-idef0call)
- [Arc (`petri.arc`)](#arc-petriarc)
- [Inhibits (`petri.inhibitor`)](#inhibits-petriinhibitor)
- [Reads (`petri.testarc`)](#reads-petritestarc)
- [Material flow (`vsm.material`)](#material-flow-vsmmaterial)
- [Push (`vsm.push`)](#push-vsmpush)
- [Pull (`vsm.pull`)](#pull-vsmpull)
- [Electronic information (`vsm.einfo`)](#electronic-information-vsmeinfo)
- [Manual information (`vsm.minfo`)](#manual-information-vsmminfo)
- [Links (`sdl.links`)](#links-sdllinks)
- [Wire (`fbd.wire`)](#wire-fbdwire)
- [Series connection (`ladder.series`)](#series-connection-ladderseries)

---

### transfers data to (`flow`)

![What the “transfers data to” line looks like](assets/relations/flow.svg)

**What it means.** Source to destination; any transport is specified separately. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// transfers data to (flow) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "transfers data to" @from_side -> @to_side {
        kind: flow;
    }
}

view picture "transfers data to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### read produces input for (`read`)

![What the “read produces input for” line looks like](assets/relations/read.svg)

**What it means.** Data source to reading activity; data arrow follows payload, not request. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// read produces input for (read) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "read produces input for" @from_side -> @to_side {
        kind: read;
    }
}

view picture "read produces input for" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### writes output to (`write`)

![What the “writes output to” line looks like](assets/relations/write.svg)

**What it means.** Writing activity to target dataset or interface. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// writes output to (write) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "writes output to" @from_side -> @to_side {
        kind: write;
    }
}

view picture "writes output to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### replicates to (`replicate`)

![What the “replicates to” line looks like](assets/relations/replicate.svg)

**What it means.** Upstream copy to receiving copy; copy identity remains explicit. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// replicates to (replicate) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "replicates to" @from_side -> @to_side {
        kind: replicate;
    }
}

view picture "replicates to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### captures changes into (`capture`)

![What the “captures changes into” line looks like](assets/relations/capture.svg)

**What it means.** Source to capture activity or captured-change representation. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// captures changes into (capture) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "captures changes into" @from_side -> @to_side {
        kind: capture;
    }
}

view picture "captures changes into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### publishes to (`publish`)

![What the “publishes to” line looks like](assets/relations/publish.svg)

**What it means.** Producer or activity to channel or published interface. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// publishes to (publish) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "publishes to" @from_side -> @to_side {
        kind: publish;
    }
}

view picture "publishes to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### delivers to (`deliver`)

![What the “delivers to” line looks like](assets/relations/deliver.svg)

**What it means.** Channel to subscription, group or consumer input. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// delivers to (deliver) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "delivers to" @from_side -> @to_side {
        kind: deliver;
    }
}

view picture "delivers to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### extracts into (`extract`)

![What the “extracts into” line looks like](assets/relations/extract.svg)

**What it means.** Source to extracted representation or extraction activity. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// extracts into (extract) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "extracts into" @from_side -> @to_side {
        kind: extract;
    }
}

view picture "extracts into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### loads into (`load`)

![What the “loads into” line looks like](assets/relations/load.svg)

**What it means.** Transfer or activity to loaded destination. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// loads into (load) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "loads into" @from_side -> @to_side {
        kind: load;
    }
}

view picture "loads into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### synchronizes toward (`sync`)

![What the “synchronizes toward” line looks like](assets/relations/sync.svg)

**What it means.** One directed synchronization leg; use two legs for bidirectional designs. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// synchronizes toward (sync) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "synchronizes toward" @from_side -> @to_side {
        kind: sync;
    }
}

view picture "synchronizes toward" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### copies snapshot to (`snapshot`)

![What the “copies snapshot to” line looks like](assets/relations/snapshot.svg)

**What it means.** Captured state to receiving artifact or load step. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// copies snapshot to (snapshot) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "copies snapshot to" @from_side -> @to_side {
        kind: snapshot;
    }
}

view picture "copies snapshot to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### exports to (`export`)

![What the “exports to” line looks like](assets/relations/export.svg)

**What it means.** Data or activity to a consumer-oriented output artifact. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// exports to (export) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "exports to" @from_side -> @to_side {
        kind: export;
    }
}

view picture "exports to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### imports into (`import`)

![What the “imports into” line looks like](assets/relations/import.svg)

**What it means.** External representation to importing activity or managed destination. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// imports into (import) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "imports into" @from_side -> @to_side {
        kind: import;
    }
}

view picture "imports into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### invalidates cache via (`invalidate`)

![What the “invalidates cache via” line looks like](assets/relations/invalidate.svg)

**What it means.** Invalidation payload to a cache-handling activity or channel. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// invalidates cache via (invalidate) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "invalidates cache via" @from_side -> @to_side {
        kind: invalidate;
    }
}

view picture "invalidates cache via" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### propagates deletion to (`delete`)

![What the “propagates deletion to” line looks like](assets/relations/delete.svg)

**What it means.** Deletion or tombstone information to a downstream system. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// propagates deletion to (delete) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "propagates deletion to" @from_side -> @to_side {
        kind: delete;
    }
}

view picture "propagates deletion to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### replays into (`replay`)

![What the “replays into” line looks like](assets/relations/replay.svg)

**What it means.** Retained messages or log entries to a processing activity. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// replays into (replay) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "replays into" @from_side -> @to_side {
        kind: replay;
    }
}

view picture "replays into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### restores into (`restore`)

![What the “restores into” line looks like](assets/relations/restore.svg)

**What it means.** Recovery artifact or restoring activity to restored state. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// restores into (restore) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "restores into" @from_side -> @to_side {
        kind: restore;
    }
}

view picture "restores into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### routes rejected data to (`reject`)

![What the “routes rejected data to” line looks like](assets/relations/reject.svg)

**What it means.** Rejected records to explicit quarantine or dead-letter storage. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// routes rejected data to (reject) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "routes rejected data to" @from_side -> @to_side {
        kind: reject;
    }
}

view picture "routes rejected data to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data transfer (`dfd.data`)

![What the “Data transfer” line looks like](assets/relations/dfd-data.svg)

**What it means.** Data transfer. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Data transfer (dfd.data) between two elements.
data demo {
    object from_side "From" { kind: "dfd.process"; }
    object to_side "To" { kind: "dfd.process"; }
    relation shows "Data transfer" @from_side -> @to_side {
        kind: "dfd.data";
    }
}

view picture "Data transfer" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Item flow (`sysml.flow`)

![What the “Item flow” line looks like](assets/relations/sysml-flow.svg)

**What it means.** Item flow. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Item flow (sysml.flow) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "Item flow" @from_side -> @to_side {
        kind: "sysml.flow";
    }
}

view picture "Item flow" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Informs (`epk.infoflow`)

![What the “Informs” line looks like](assets/relations/epk-infoflow.svg)

**What it means.** Informs. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Informs (epk.infoflow) between two elements.
data demo {
    object from_side "From" { kind: "epk.infoobject"; }
    object to_side "To" { kind: "epk.infoobject"; }
    relation shows "Informs" @from_side -> @to_side {
        kind: "epk.infoflow";
    }
}

view picture "Informs" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Flow (`idef0.flow`)

![What the “Flow” line looks like](assets/relations/idef0-flow.svg)

**What it means.** Flows. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Flow (idef0.flow) between two elements.
data demo {
    object from_side "From" { kind: "idef0.activity"; }
    object to_side "To" { kind: "idef0.activity"; }
    relation shows "Flow" @from_side -> @to_side {
        kind: "idef0.flow";
    }
}

view picture "Flow" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Call (`idef0.call`)

![What the “Call” line looks like](assets/relations/idef0-call.svg)

**What it means.** Calls. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Call (idef0.call) between two elements.
data demo {
    object from_side "From" { kind: "idef0.activity"; }
    object to_side "To" { kind: "idef0.activity"; }
    relation shows "Call" @from_side -> @to_side {
        kind: "idef0.call";
    }
}

view picture "Call" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Arc (`petri.arc`)

![What the “Arc” line looks like](assets/relations/petri-arc.svg)

**What it means.** Flows. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Arc (petri.arc) between two elements.
data demo {
    object from_side "From" { kind: "petri.place"; }
    object to_side "To" { kind: "petri.place"; }
    relation shows "Arc" @from_side -> @to_side {
        kind: "petri.arc";
    }
}

view picture "Arc" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Inhibits (`petri.inhibitor`)

![What the “Inhibits” line looks like](assets/relations/petri-inhibitor.svg)

**What it means.** Inhibits. It ends with a circle mark — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Inhibits (petri.inhibitor) between two elements.
data demo {
    object from_side "From" { kind: "petri.place"; }
    object to_side "To" { kind: "petri.transition"; }
    relation shows "Inhibits" @from_side -> @to_side {
        kind: "petri.inhibitor";
    }
}

view picture "Inhibits" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Reads (`petri.testarc`)

![What the “Reads” line looks like](assets/relations/petri-testarc.svg)

**What it means.** Reads. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Reads (petri.testarc) between two elements.
data demo {
    object from_side "From" { kind: "petri.place"; }
    object to_side "To" { kind: "petri.place"; }
    relation shows "Reads" @from_side -> @to_side {
        kind: "petri.testarc";
    }
}

view picture "Reads" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Material flow (`vsm.material`)

![What the “Material flow” line looks like](assets/relations/vsm-material.svg)

**What it means.** Flows. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Material flow (vsm.material) between two elements.
data demo {
    object from_side "From" { kind: "vsm.process"; }
    object to_side "To" { kind: "vsm.process"; }
    relation shows "Material flow" @from_side -> @to_side {
        kind: "vsm.material";
    }
}

view picture "Material flow" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Push (`vsm.push`)

![What the “Push” line looks like](assets/relations/vsm-push.svg)

**What it means.** Pushes. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Push (vsm.push) between two elements.
data demo {
    object from_side "From" { kind: "vsm.process"; }
    object to_side "To" { kind: "vsm.process"; }
    relation shows "Push" @from_side -> @to_side {
        kind: "vsm.push";
    }
}

view picture "Push" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Pull (`vsm.pull`)

![What the “Pull” line looks like](assets/relations/vsm-pull.svg)

**What it means.** Pulls. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Pull (vsm.pull) between two elements.
data demo {
    object from_side "From" { kind: "vsm.process"; }
    object to_side "To" { kind: "vsm.process"; }
    relation shows "Pull" @from_side -> @to_side {
        kind: "vsm.pull";
    }
}

view picture "Pull" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Electronic information (`vsm.einfo`)

![What the “Electronic information” line looks like](assets/relations/vsm-einfo.svg)

**What it means.** Informs (electronic). It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Electronic information (vsm.einfo) between two elements.
data demo {
    object from_side "From" { kind: "vsm.process"; }
    object to_side "To" { kind: "vsm.process"; }
    relation shows "Electronic information" @from_side -> @to_side {
        kind: "vsm.einfo";
    }
}

view picture "Electronic information" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Manual information (`vsm.minfo`)

![What the “Manual information” line looks like](assets/relations/vsm-minfo.svg)

**What it means.** Informs. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Manual information (vsm.minfo) between two elements.
data demo {
    object from_side "From" { kind: "vsm.process"; }
    object to_side "To" { kind: "vsm.process"; }
    relation shows "Manual information" @from_side -> @to_side {
        kind: "vsm.minfo";
    }
}

view picture "Manual information" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Links (`sdl.links`)

![What the “Links” line looks like](assets/relations/sdl-links.svg)

**What it means.** Links. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Links (sdl.links) between two elements.
data demo {
    object from_side "From" { kind: "sdl.signal"; }
    object to_side "To" { kind: "sdl.block"; }
    relation shows "Links" @from_side -> @to_side {
        kind: "sdl.links";
    }
}

view picture "Links" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wire (`fbd.wire`)

![What the “Wire” line looks like](assets/relations/fbd-wire.svg)

**What it means.** Connects. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Wire (fbd.wire) between two elements.
data demo {
    object from_side "From" { kind: "fbd.block"; }
    object to_side "To" { kind: "fbd.block"; }
    relation shows "Wire" @from_side -> @to_side {
        kind: "fbd.wire";
    }
}

view picture "Wire" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Series connection (`ladder.series`)

![What the “Series connection” line looks like](assets/relations/ladder-series.svg)

**What it means.** Wires in series. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Series connection (ladder.series) between two elements.
data demo {
    object from_side "From" { kind: "ladder.contact"; }
    object to_side "To" { kind: "ladder.contact"; }
    relation shows "Series connection" @from_side -> @to_side {
        kind: "ladder.series";
    }
}

view picture "Series connection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

# Reference — Mapping & representation relations

Mapping relations say *this stands for that*: a table represents a business entity, a field binds to a domain, a copy is a copy *of*. They are the glue between the meaning layer and the building layers — the lines that let one model serve an ER diagram and a concept diagram without drifting apart.

This page lists every **Mapping** relation in DDN — 20 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Mapping relations end in an **open arrow** pointing at the thing being represented or bound. No cardinality marks. Labels name the mapping when the verb alone isn’t enough.

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [represents (`represents`)](#represents-represents)
- [instance of (`instance`)](#instance-of-instance)
- [uses semantic domain (`domain`)](#uses-semantic-domain-domain)
- [candidate domain match (`candidate`)](#candidate-domain-match-candidate)
- [has representation binding (`binds`)](#has-representation-binding-binds)
- [placed on (`placed`)](#placed-on-placed)
- [member of namespace (`namespace`)](#member-of-namespace-namespace)
- [realizes partition (`realizes`)](#realizes-partition-realizes)
- [replica of (`copyof`)](#replica-of-copyof)
- [co-located with (`coloc`)](#co-located-with-coloc)
- [implements (`implements`)](#implements-implements)
- [exposes interface (`exposes`)](#exposes-interface-exposes)
- [version of (`version`)](#version-of-version)
- [supersedes (`supersedes`)](#supersedes-supersedes)
- [compatible with (`compat`)](#compatible-with-compat)
- [sample field binds to (`bindfield`)](#sample-field-binds-to-bindfield)
- [«exhibits» (`uaf.exhibits`)](#«exhibits»-uafexhibits)
- [«mapsTo» (`uaf.mapsto`)](#«mapsto»-uafmapsto)
- [«performs» (`uaf.performs`)](#«performs»-uafperforms)
- [«forecast» (`uaf.forecast`)](#«forecast»-uafforecast)

---

### represents (`represents`)

![What the “represents” line looks like](assets/relations/represents.svg)

**What it means.** Data representation to business concept. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// represents (represents) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "represents" @from_side -> @to_side {
        kind: represents;
    }
}

view picture "represents" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### instance of (`instance`)

![What the “instance of” line looks like](assets/relations/instance.svg)

**What it means.** Deployed instance to its definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// instance of (instance) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "instance of" @from_side -> @to_side {
        kind: instance;
    }
}

view picture "instance of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### uses semantic domain (`domain`)

![What the “uses semantic domain” line looks like](assets/relations/domain.svg)

**What it means.** Field or property to semantic domain. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// uses semantic domain (domain) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "uses semantic domain" @from_side -> @to_side {
        kind: domain;
    }
}

view picture "uses semantic domain" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### candidate domain match (`candidate`)

![What the “candidate domain match” line looks like](assets/relations/candidate.svg)

**What it means.** Field to suggested domain; never approved merely by a matching name. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// candidate domain match (candidate) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "candidate domain match" @from_side -> @to_side {
        kind: candidate;
    }
}

view picture "candidate domain match" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### has representation binding (`binds`)

![What the “has representation binding” line looks like](assets/relations/binds.svg)

**What it means.** Semantic domain to binding; binding identifies platform, type and constraints. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// has representation binding (binds) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "has representation binding" @from_side -> @to_side {
        kind: binds;
    }
}

view picture "has representation binding" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### placed on (`placed`)

![What the “placed on” line looks like](assets/relations/placed.svg)

**What it means.** Deployed copy or resource to its physical/service placement. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// placed on (placed) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "placed on" @from_side -> @to_side {
        kind: placed;
    }
}

view picture "placed on" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### member of namespace (`namespace`)

![What the “member of namespace” line looks like](assets/relations/namespace.svg)

**What it means.** Named object to its name-resolution scope. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// member of namespace (namespace) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "member of namespace" @from_side -> @to_side {
        kind: namespace;
    }
}

view picture "member of namespace" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### realizes partition (`realizes`)

![What the “realizes partition” line looks like](assets/relations/realizes.svg)

**What it means.** Deployed fragment copy to logical fragment. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// realizes partition (realizes) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "realizes partition" @from_side -> @to_side {
        kind: realizes;
    }
}

view picture "realizes partition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### replica of (`copyof`)

![What the “replica of” line looks like](assets/relations/copyof.svg)

**What it means.** Receiving copy to represented/source copy; distinct from a forward replication flow. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// replica of (copyof) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "replica of" @from_side -> @to_side {
        kind: copyof;
    }
}

view picture "replica of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### co-located with (`coloc`)

![What the “co-located with” line looks like](assets/relations/coloc.svg)

**What it means.** Peers governed by a named co-location requirement; direction has no meaning. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// co-located with (coloc) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "co-located with" @from_side -> @to_side {
        kind: coloc;
    }
}

view picture "co-located with" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### implements (`implements`)

![What the “implements” line looks like](assets/relations/implements.svg)

**What it means.** Implementation element to a logical contract or definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// implements (implements) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "implements" @from_side -> @to_side {
        kind: implements;
    }
}

view picture "implements" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### exposes interface (`exposes`)

![What the “exposes interface” line looks like](assets/relations/exposes.svg)

**What it means.** Resource to its published interface definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// exposes interface (exposes) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "exposes interface" @from_side -> @to_side {
        kind: exposes;
    }
}

view picture "exposes interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### version of (`version`)

![What the “version of” line looks like](assets/relations/version.svg)

**What it means.** Specific version to stable definition identity. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// version of (version) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "version of" @from_side -> @to_side {
        kind: version;
    }
}

view picture "version of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### supersedes (`supersedes`)

![What the “supersedes” line looks like](assets/relations/supersedes.svg)

**What it means.** New version or replacement to the predecessor. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// supersedes (supersedes) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "supersedes" @from_side -> @to_side {
        kind: supersedes;
    }
}

view picture "supersedes" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### compatible with (`compat`)

![What the “compatible with” line looks like](assets/relations/compat.svg)

**What it means.** Schema version to the referenced compatibility baseline, under a named rule. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// compatible with (compat) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "compatible with" @from_side -> @to_side {
        kind: compat;
    }
}

view picture "compatible with" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### sample field binds to (`bindfield`)

![What the “sample field binds to” line looks like](assets/relations/bindfield.svg)

**What it means.** Sample-grid column to structural field identity. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// sample field binds to (bindfield) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "sample field binds to" @from_side -> @to_side {
        kind: bindfield;
    }
}

view picture "sample field binds to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «exhibits» (`uaf.exhibits`)

![What the “«exhibits»” line looks like](assets/relations/uaf-exhibits.svg)

**What it means.** «exhibits». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «exhibits» (uaf.exhibits) between two elements.
data demo {
    object from_side "From" { kind: "uaf.opperformer"; }
    object to_side "To" { kind: "uaf.capability"; }
    relation shows "«exhibits»" @from_side -> @to_side {
        kind: "uaf.exhibits";
    }
}

view picture "«exhibits»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «mapsTo» (`uaf.mapsto`)

![What the “«mapsTo»” line looks like](assets/relations/uaf-mapsto.svg)

**What it means.** «mapsTo». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «mapsTo» (uaf.mapsto) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "«mapsTo»" @from_side -> @to_side {
        kind: "uaf.mapsto";
    }
}

view picture "«mapsTo»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «performs» (`uaf.performs`)

![What the “«performs»” line looks like](assets/relations/uaf-performs.svg)

**What it means.** «performs». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «performs» (uaf.performs) between two elements.
data demo {
    object from_side "From" { kind: "uaf.organization"; }
    object to_side "To" { kind: "uaf.opactivity"; }
    relation shows "«performs»" @from_side -> @to_side {
        kind: "uaf.performs";
    }
}

view picture "«performs»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «forecast» (`uaf.forecast`)

![What the “«forecast»” line looks like](assets/relations/uaf-forecast.svg)

**What it means.** «forecast». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «forecast» (uaf.forecast) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "«forecast»" @from_side -> @to_side {
        kind: "uaf.forecast";
    }
}

view picture "«forecast»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

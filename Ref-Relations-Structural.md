# Reference — Structural relations

Structural relations say two *things* belong together: a purchase belongs to a customer, a wheel is part of a car, a savings account is a kind of account. Nothing moves along these lines — they state how the world is arranged. This is the only relation family that may carry **cardinality marks** (crow’s feet, bars and circles) at its ends.

This page lists every **Structural** relation in DDN — 35 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Structural relations accept the participation marks `one`, `zeroone`, `many`, `zeromany` (crow’s-foot cardinality), plus `diamond` (containment — the diamond sits at the *container* end) and `triangle` (points at the more general type). Set them with `source_mark:` / `target_mark:`. Any other mark on a structural relation is an error (DDN114), and these marks on any *other* family are an error too.

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [associated with (`assoc`)](#associated-with-assoc)
- [references (`ref`)](#references-ref)
- [embeds (`emb`)](#embeds-emb)
- [has member (`mem`)](#has-member-mem)
- [specializes (`subtype`)](#specializes-subtype)
- [partitioned into (`part`)](#partitioned-into-part)
- [graph edge connects (`edge`)](#graph-edge-connects-edge)
- [identifies (`ident`)](#identifies-ident)
- [same business identity (`same`)](#same-business-identity-same)
- [Association (`uml.association`)](#association-umlassociation)
- [Generalization (`uml.generalization`)](#generalization-umlgeneralization)
- [Provided interface (`uml.provided`)](#provided-interface-umlprovided)
- [Required interface (`uml.required`)](#required-interface-umlrequired)
- [Communication path (`uml.commpath`)](#communication-path-umlcommpath)
- [Assembly connector (`uml.assembly`)](#assembly-connector-umlassembly)
- [Connector (`uml.connector`)](#connector-umlconnector)
- [Link (`uml.link`)](#link-umllink)
- [Extension (`uml.extension`)](#extension-umlextension)
- [Participates in (`uml.uses`)](#participates-in-umluses)
- [Responsibility assignment (`analysis.assignment`)](#responsibility-assignment-analysisassignment)
- [Data access (`analysis.access`)](#data-access-analysisaccess)
- [Contributes to (`quality.cause`)](#contributes-to-qualitycause)
- [Decomposes into (`analysis.decomposes`)](#decomposes-into-analysisdecomposes)
- [Conversation link (`bpmn.conversationlink`)](#conversation-link-bpmnconversationlink)
- [serves / relates to (`archi.rel`)](#serves-/-relates-to-archirel)
- [attaches to (`network.attaches`)](#attaches-to-networkattaches)
- [partner of (`family.partner_of`)](#partner-of-familypartner_of)
- [Composition (`sysml.composition`)](#composition-sysmlcomposition)
- [«assignedTo» (`uaf.assignedto`)](#«assignedto»-uafassignedto)
- [«owns» (`uaf.owns`)](#«owns»-uafowns)
- [Assigned to (`epk.assigned`)](#assigned-to-epkassigned)
- [Plays (`orm.plays`)](#plays-ormplays)
- [«subset» (`orm.subset`)](#«subset»-ormsubset)
- [«equality» (`orm.equality`)](#«equality»-ormequality)
- [«exclusion» (`orm.exclusion`)](#«exclusion»-ormexclusion)

---

### associated with (`assoc`)

![What the “associated with” line looks like](assets/relations/assoc.svg)

**What it means.** Concept or structure to related concept or structure; no enforcement implied. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// associated with (assoc) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "associated with" @from_side -> @to_side {
        kind: assoc;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "associated with" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### references (`ref`)

![What the “references” line looks like](assets/relations/ref.svg)

**What it means.** Referencing structure or field to referenced structure or field. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// references (ref) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "references" @from_side -> @to_side {
        kind: ref;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "references" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### embeds (`emb`)

![What the “embeds” line looks like](assets/relations/emb.svg)

**What it means.** Container to embedded structure; diamond sits at the containing end. It starts with a diamond mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// embeds (emb) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "embeds" @from_side -> @to_side {
        kind: emb;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "embeds" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### has member (`mem`)

![What the “has member” line looks like](assets/relations/mem.svg)

**What it means.** Collection or group to explicit member; not generic physical containment. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// has member (mem) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "has member" @from_side -> @to_side {
        kind: mem;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "has member" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### specializes (`subtype`)

![What the “specializes” line looks like](assets/relations/subtype.svg)

**What it means.** Specific type to general type; hollow triangle is at the general end. It ends with a triangle mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// specializes (subtype) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "specializes" @from_side -> @to_side {
        kind: subtype;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "specializes" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### partitioned into (`part`)

![What the “partitioned into” line looks like](assets/relations/part.svg)

**What it means.** Logical dataset to its logical fragment; not to a replica. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// partitioned into (part) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "partitioned into" @from_side -> @to_side {
        kind: part;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "partitioned into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### graph edge connects (`edge`)

![What the “graph edge connects” line looks like](assets/relations/edge.svg)

**What it means.** Node-type endpoints through an explicit edge-type definition. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// graph edge connects (edge) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "graph edge connects" @from_side -> @to_side {
        kind: edge;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "graph edge connects" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### identifies (`ident`)

![What the “identifies” line looks like](assets/relations/ident.svg)

**What it means.** Identity definition or fields to the identified concept or structure. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// identifies (ident) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "identifies" @from_side -> @to_side {
        kind: ident;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "identifies" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### same business identity (`same`)

![What the “same business identity” line looks like](assets/relations/same.svg)

**What it means.** Related representations share an explicitly scoped business identity. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// same business identity (same) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "same business identity" @from_side -> @to_side {
        kind: same;
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "same business identity" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Association (`uml.association`)

![What the “Association” line looks like](assets/relations/uml-association.svg)

**What it means.** Association. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Association (uml.association) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.class"; }
    relation shows "Association" @from_side -> @to_side {
        kind: "uml.association";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Association" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Generalization (`uml.generalization`)

![What the “Generalization” line looks like](assets/relations/uml-generalization.svg)

**What it means.** Generalization. It ends with a triangle mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Generalization (uml.generalization) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.class"; }
    relation shows "Generalization" @from_side -> @to_side {
        kind: "uml.generalization";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Generalization" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Provided interface (`uml.provided`)

![What the “Provided interface” line looks like](assets/relations/uml-provided.svg)

**What it means.** Provides. It ends with a lollipop mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Provided interface (uml.provided) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.interface"; }
    relation shows "Provided interface" @from_side -> @to_side {
        kind: "uml.provided";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Provided interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Required interface (`uml.required`)

![What the “Required interface” line looks like](assets/relations/uml-required.svg)

**What it means.** Requires. It starts with a socket mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Required interface (uml.required) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.interface"; }
    relation shows "Required interface" @from_side -> @to_side {
        kind: "uml.required";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Required interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Communication path (`uml.commpath`)

![What the “Communication path” line looks like](assets/relations/uml-commpath.svg)

**What it means.** Connects. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Communication path (uml.commpath) between two elements.
data demo {
    object from_side "From" { kind: "uml.node"; }
    object to_side "To" { kind: "uml.node"; }
    relation shows "Communication path" @from_side -> @to_side {
        kind: "uml.commpath";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Communication path" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Assembly connector (`uml.assembly`)

![What the “Assembly connector” line looks like](assets/relations/uml-assembly.svg)

**What it means.** Assembles. It starts with a socket mark and ends with a lollipop mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Assembly connector (uml.assembly) between two elements.
data demo {
    object from_side "From" { kind: "uml.component"; }
    object to_side "To" { kind: "uml.component"; }
    relation shows "Assembly connector" @from_side -> @to_side {
        kind: "uml.assembly";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Assembly connector" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Connector (`uml.connector`)

![What the “Connector” line looks like](assets/relations/uml-connector.svg)

**What it means.** Connects. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Connector (uml.connector) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.class"; }
    relation shows "Connector" @from_side -> @to_side {
        kind: "uml.connector";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Connector" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Link (`uml.link`)

![What the “Link” line looks like](assets/relations/uml-link.svg)

**What it means.** Links. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Link (uml.link) between two elements.
data demo {
    object from_side "From" { kind: record; }
    object to_side "To" { kind: record; }
    relation shows "Link" @from_side -> @to_side {
        kind: "uml.link";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Link" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Extension (`uml.extension`)

![What the “Extension” line looks like](assets/relations/uml-extension.svg)

**What it means.** Extends. It ends with a filled_triangle mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Extension (uml.extension) between two elements.
data demo {
    object from_side "From" { kind: "uml.stereotype"; }
    object to_side "To" { kind: "uml.metaclass"; }
    relation shows "Extension" @from_side -> @to_side {
        kind: "uml.extension";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Extension" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Participates in (`uml.uses`)

![What the “Participates in” line looks like](assets/relations/uml-uses.svg)

**What it means.** Participates in. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Participates in (uml.uses) between two elements.
data demo {
    object from_side "From" { kind: "uml.actor"; }
    object to_side "To" { kind: "uml.usecase"; }
    relation shows "Participates in" @from_side -> @to_side {
        kind: "uml.uses";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Participates in" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Responsibility assignment (`analysis.assignment`)

![What the “Responsibility assignment” line looks like](assets/relations/analysis-assignment.svg)

**What it means.** Responsibility assignment. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Responsibility assignment (analysis.assignment) between two elements.
data demo {
    object from_side "From" { kind: "analysis.task"; }
    object to_side "To" { kind: "analysis.role"; }
    relation shows "Responsibility assignment" @from_side -> @to_side {
        kind: "analysis.assignment";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Responsibility assignment" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data access (`analysis.access`)

![What the “Data access” line looks like](assets/relations/analysis-access.svg)

**What it means.** Data access. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Data access (analysis.access) between two elements.
data demo {
    object from_side "From" { kind: "analysis.task"; }
    object to_side "To" { kind: entity; }
    relation shows "Data access" @from_side -> @to_side {
        kind: "analysis.access";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Data access" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Contributes to (`quality.cause`)

![What the “Contributes to” line looks like](assets/relations/quality-cause.svg)

**What it means.** Contributes to. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Contributes to (quality.cause) between two elements.
data demo {
    object from_side "From" { kind: "quality.category"; }
    object to_side "To" { kind: "quality.effect"; }
    relation shows "Contributes to" @from_side -> @to_side {
        kind: "quality.cause";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Contributes to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decomposes into (`analysis.decomposes`)

![What the “Decomposes into” line looks like](assets/relations/analysis-decomposes.svg)

**What it means.** Decomposes into. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Decomposes into (analysis.decomposes) between two elements.
data demo {
    object from_side "From" { kind: "analysis.task"; }
    object to_side "To" { kind: "analysis.task"; }
    relation shows "Decomposes into" @from_side -> @to_side {
        kind: "analysis.decomposes";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Decomposes into" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Conversation link (`bpmn.conversationlink`)

![What the “Conversation link” line looks like](assets/relations/bpmn-conversationlink.svg)

**What it means.** Links. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Conversation link (bpmn.conversationlink) between two elements.
data demo {
    object from_side "From" { kind: "uml.actor"; }
    object to_side "To" { kind: "flow.conversation"; }
    relation shows "Conversation link" @from_side -> @to_side {
        kind: "bpmn.conversationlink";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Conversation link" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### serves / relates to (`archi.rel`)

![What the “serves / relates to” line looks like](assets/relations/archi-rel.svg)

**What it means.** serves / relates to. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// serves / relates to (archi.rel) between two elements.
data demo {
    object from_side "From" { kind: "archi.business_actor"; }
    object to_side "To" { kind: "archi.business_actor"; }
    relation shows "serves / relates to" @from_side -> @to_side {
        kind: "archi.rel";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "serves / relates to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### attaches to (`network.attaches`)

![What the “attaches to” line looks like](assets/relations/network-attaches.svg)

**What it means.** attaches to. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// attaches to (network.attaches) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "attaches to" @from_side -> @to_side {
        kind: "network.attaches";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "attaches to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### partner of (`family.partner_of`)

![What the “partner of” line looks like](assets/relations/family-partner_of.svg)

**What it means.** partner of. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// partner of (family.partner_of) between two elements.
data demo {
    object from_side "From" { kind: "family.person"; }
    object to_side "To" { kind: "family.person"; }
    relation shows "partner of" @from_side -> @to_side {
        kind: "family.partner_of";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "partner of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Composition (`sysml.composition`)

![What the “Composition” line looks like](assets/relations/sysml-composition.svg)

**What it means.** Composes. It starts with a diamond mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Composition (sysml.composition) between two elements.
data demo {
    object from_side "From" { kind: "sysml.block"; }
    object to_side "To" { kind: "sysml.block"; }
    relation shows "Composition" @from_side -> @to_side {
        kind: "sysml.composition";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Composition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «assignedTo» (`uaf.assignedto`)

![What the “«assignedTo»” line looks like](assets/relations/uaf-assignedto.svg)

**What it means.** «assignedTo». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «assignedTo» (uaf.assignedto) between two elements.
data demo {
    object from_side "From" { kind: "uaf.organization"; }
    object to_side "To" { kind: object; }
    relation shows "«assignedTo»" @from_side -> @to_side {
        kind: "uaf.assignedto";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "«assignedTo»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «owns» (`uaf.owns`)

![What the “«owns»” line looks like](assets/relations/uaf-owns.svg)

**What it means.** «owns». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «owns» (uaf.owns) between two elements.
data demo {
    object from_side "From" { kind: "uaf.organization"; }
    object to_side "To" { kind: object; }
    relation shows "«owns»" @from_side -> @to_side {
        kind: "uaf.owns";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "«owns»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Assigned to (`epk.assigned`)

![What the “Assigned to” line looks like](assets/relations/epk-assigned.svg)

**What it means.** Assigned to. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Assigned to (epk.assigned) between two elements.
data demo {
    object from_side "From" { kind: "epk.orgunit"; }
    object to_side "To" { kind: "epk.function"; }
    relation shows "Assigned to" @from_side -> @to_side {
        kind: "epk.assigned";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Assigned to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Plays (`orm.plays`)

![What the “Plays” line looks like](assets/relations/orm-plays.svg)

**What it means.** Plays. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Plays (orm.plays) between two elements.
data demo {
    object from_side "From" { kind: "orm.facttype"; }
    object to_side "To" { kind: "orm.entitytype"; }
    relation shows "Plays" @from_side -> @to_side {
        kind: "orm.plays";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "Plays" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «subset» (`orm.subset`)

![What the “«subset»” line looks like](assets/relations/orm-subset.svg)

**What it means.** «subset». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «subset» (orm.subset) between two elements.
data demo {
    object from_side "From" { kind: "orm.facttype"; }
    object to_side "To" { kind: "orm.facttype"; }
    relation shows "«subset»" @from_side -> @to_side {
        kind: "orm.subset";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "«subset»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «equality» (`orm.equality`)

![What the “«equality»” line looks like](assets/relations/orm-equality.svg)

**What it means.** «equality». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «equality» (orm.equality) between two elements.
data demo {
    object from_side "From" { kind: "orm.facttype"; }
    object to_side "To" { kind: "orm.facttype"; }
    relation shows "«equality»" @from_side -> @to_side {
        kind: "orm.equality";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "«equality»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «exclusion» (`orm.exclusion`)

![What the “«exclusion»” line looks like](assets/relations/orm-exclusion.svg)

**What it means.** «exclusion». It ends with a xcircle mark — read it in the arrow direction: “From → To”.

**Endpoint options.** The example shows crow’s-foot marks (`zeromany` on the source, `one` on the target). Swap in `one`, `zeroone`, `many`, or use `diamond`/`triangle` for containment and generalization.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «exclusion» (orm.exclusion) between two elements.
data demo {
    object from_side "From" { kind: "orm.facttype"; }
    object to_side "To" { kind: "orm.facttype"; }
    relation shows "«exclusion»" @from_side -> @to_side {
        kind: "orm.exclusion";
        source_mark: zeromany;
        target_mark: one;
    }
}

view picture "«exclusion»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

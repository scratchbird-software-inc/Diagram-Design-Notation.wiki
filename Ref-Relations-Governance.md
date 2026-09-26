# Reference — Governance & responsibility relations

Governance relations attach *people and rules* to things: owns, stewards, operates, grants, classifies, retains. They’re what turns an architecture sketch into something an organization can act on — every box with an owner is a box someone can be asked about.

This page lists every **Governance** relation in DDN — 14 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Governance relations end in an **open arrow** pointing at the governed thing. No cardinality marks. Labels can carry scope (“production only”, “EU residents”).

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [owned by (`owns`)](#owned-by-owns)
- [stewarded by (`steward`)](#stewarded-by-steward)
- [operated by (`operate`)](#operated-by-operate)
- [governed by (`policy`)](#governed-by-policy)
- [conforms to contract (`contract`)](#conforms-to-contract-contract)
- [grants access to (`grant`)](#grants-access-to-grant)
- [classified as (`class`)](#classified-as-class)
- [must reside within (`resides`)](#must-reside-within-resides)
- [retained under (`retain`)](#retained-under-retain)
- [preserved under (`hold`)](#preserved-under-hold)
- [validated against (`quality`)](#validated-against-quality)
- [subject to objective (`slo`)](#subject-to-objective-slo)
- [permitted under (`consent`)](#permitted-under-consent)
- [has direct report (`reports_to`)](#has-direct-report-reports_to)

---

### owned by (`owns`)

![What the “owned by” line looks like](assets/relations/owns.svg)

**What it means.** Resource to accountable owner; do not reverse this without changing the verb. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// owned by (owns) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "owned by" @from_side -> @to_side {
        kind: owns;
    }
}

view picture "owned by" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### stewarded by (`steward`)

![What the “stewarded by” line looks like](assets/relations/steward.svg)

**What it means.** Resource to party responsible for semantic stewardship. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// stewarded by (steward) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "stewarded by" @from_side -> @to_side {
        kind: steward;
    }
}

view picture "stewarded by" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### operated by (`operate`)

![What the “operated by” line looks like](assets/relations/operate.svg)

**What it means.** Service or pipeline to operationally responsible party. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// operated by (operate) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "operated by" @from_side -> @to_side {
        kind: operate;
    }
}

view picture "operated by" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### governed by (`policy`)

![What the “governed by” line looks like](assets/relations/policy.svg)

**What it means.** Resource or flow to applicable policy definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// governed by (policy) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "governed by" @from_side -> @to_side {
        kind: policy;
    }
}

view picture "governed by" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### conforms to contract (`contract`)

![What the “conforms to contract” line looks like](assets/relations/contract.svg)

**What it means.** Producer, interface or dataset to its governing contract. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// conforms to contract (contract) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "conforms to contract" @from_side -> @to_side {
        kind: contract;
    }
}

view picture "conforms to contract" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### grants access to (`grant`)

![What the “grants access to” line looks like](assets/relations/grant.svg)

**What it means.** Entitlement definition to the protected resource; principal is separately bound. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// grants access to (grant) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "grants access to" @from_side -> @to_side {
        kind: grant;
    }
}

view picture "grants access to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### classified as (`class`)

![What the “classified as” line looks like](assets/relations/class.svg)

**What it means.** Resource or field to a classification definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// classified as (class) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "classified as" @from_side -> @to_side {
        kind: class;
    }
}

view picture "classified as" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### must reside within (`resides`)

![What the “must reside within” line looks like](assets/relations/resides.svg)

**What it means.** Resource to an allowed-location scope; not observed placement. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// must reside within (resides) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "must reside within" @from_side -> @to_side {
        kind: resides;
    }
}

view picture "must reside within" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### retained under (`retain`)

![What the “retained under” line looks like](assets/relations/retain.svg)

**What it means.** Resource to retention definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// retained under (retain) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "retained under" @from_side -> @to_side {
        kind: retain;
    }
}

view picture "retained under" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### preserved under (`hold`)

![What the “preserved under” line looks like](assets/relations/hold.svg)

**What it means.** Resource to legal-hold or preservation instruction. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// preserved under (hold) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "preserved under" @from_side -> @to_side {
        kind: hold;
    }
}

view picture "preserved under" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### validated against (`quality`)

![What the “validated against” line looks like](assets/relations/quality.svg)

**What it means.** Resource to quality assertion. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// validated against (quality) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "validated against" @from_side -> @to_side {
        kind: quality;
    }
}

view picture "validated against" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### subject to objective (`slo`)

![What the “subject to objective” line looks like](assets/relations/slo.svg)

**What it means.** Service or flow to SLO definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// subject to objective (slo) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "subject to objective" @from_side -> @to_side {
        kind: slo;
    }
}

view picture "subject to objective" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### permitted under (`consent`)

![What the “permitted under” line looks like](assets/relations/consent.svg)

**What it means.** Processing or dataset to permission/consent basis where explicitly modeled. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// permitted under (consent) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "permitted under" @from_side -> @to_side {
        kind: consent;
    }
}

view picture "permitted under" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### has direct report (`reports_to`)

![What the “has direct report” line looks like](assets/relations/reports_to.svg)

**What it means.** Manager/lead to direct report in an organisational tree; direction is parent to child (like emb), so tree roots are nodes with no incoming reports_to edge. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// has direct report (reports_to) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "has direct report" @from_side -> @to_side {
        kind: reports_to;
    }
}

view picture "has direct report" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

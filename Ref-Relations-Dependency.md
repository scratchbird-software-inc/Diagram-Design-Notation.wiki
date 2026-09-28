# Reference — Dependency & reference relations

Dependency relations say *needs*: this report needs that dataset, this service calls that API, this field uses that domain. A dependency does **not** say data moves — that’s what flow relations are for. Dependency lines are dashed with an open arrow, so a reader can tell “talks to” from “sends to” at a glance.

This page lists every **Dependency** relation in DDN — 39 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Dependency relations end in an **open arrow** — direction of need, read the verb. No cardinality marks. Labels name the nature of the need (“reads schema”, “onboarding queries”).

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [depends on (`depends`)](#depends-on-depends)
- [calls definition (`calls`)](#calls-definition-calls)
- [queries interface of (`queries`)](#queries-interface-of-queries)
- [refresh depends on (`refresh`)](#refresh-depends-on-refresh)
- [looks up using (`lookup`)](#looks-up-using-lookup)
- [uses resource (`uses`)](#uses-resource-uses)
- [aliases (`aliases`)](#aliases-aliases)
- [enforces constraint on (`enforces`)](#enforces-constraint-on-enforces)
- [Realization (`uml.realization`)](#realization-umlrealization)
- [«deploy» (`uml.deploy`)](#«deploy»-umldeploy)
- [«manifest» (`uml.manifest`)](#«manifest»-umlmanifest)
- [Delegation connector (`uml.delegation`)](#delegation-connector-umldelegation)
- [«import» (`uml.import`)](#«import»-umlimport)
- [«access» (`uml.access`)](#«access»-umlaccess)
- [«merge» (`uml.merge`)](#«merge»-umlmerge)
- [«apply» (`uml.application`)](#«apply»-umlapplication)
- [Dependency (`uml.dependency`)](#dependency-umldependency)
- [«include» (`uml.include`)](#«include»-umlinclude)
- [«extend» (`uml.extend`)](#«extend»-umlextend)
- [Satisfies (`req.satisfies`)](#satisfies-reqsatisfies)
- [Verifies (`req.verifies`)](#verifies-reqverifies)
- [Derived from (`req.derives`)](#derived-from-reqderives)
- [Dependency (`cmmn.dependency`)](#dependency-cmmndependency)
- [Uses / interacts with (`c4.rel`)](#uses-/-interacts-with-c4rel)
- [Data association (`bpmn.association`)](#data-association-bpmnassociation)
- [«deriveReqt» (`sysml.derive`)](#«derivereqt»-sysmlderive)
- [«satisfy» (`sysml.satisfy`)](#«satisfy»-sysmlsatisfy)
- [«verify» (`sysml.verify`)](#«verify»-sysmlverify)
- [«refine» (`sysml.refine`)](#«refine»-sysmlrefine)
- [«trace» (`sysml.trace`)](#«trace»-sysmltrace)
- [«copy» (`sysml.copy`)](#«copy»-sysmlcopy)
- [«master» (`sysml.master`)](#«master»-sysmlmaster)
- [«allocate» (`sysml.allocate`)](#«allocate»-sysmlallocate)
- [«capabilityDependency» (`uaf.capabilitydependency`)](#«capabilitydependency»-uafcapabilitydependency)
- [«satisfiesCapability» (`uaf.satisfiescapability`)](#«satisfiescapability»-uafsatisfiescapability)
- [«compliesWith» (`uaf.complieswith`)](#«complieswith»-uafcomplieswith)
- [«mitigates» (`uaf.mitigates`)](#«mitigates»-uafmitigates)
- [«milestoneDependency» (`uaf.milestonedependency`)](#«milestonedependency»-uafmilestonedependency)
- [«supports» (`uaf.supports`)](#«supports»-uafsupports)

---

### depends on (`depends`)

![What the “depends on” line looks like](assets/relations/depends.svg)

**What it means.** Dependent definition to the definition it requires. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// depends on (depends) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "depends on" @from_side -> @to_side {
        kind: depends;
    }
}

view picture "depends on" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### calls definition (`calls`)

![What the “calls definition” line looks like](assets/relations/calls.svg)

**What it means.** Calling definition to callable definition; not a runtime data-flow assertion. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// calls definition (calls) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "calls definition" @from_side -> @to_side {
        kind: calls;
    }
}

view picture "calls definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### queries interface of (`queries`)

![What the “queries interface of” line looks like](assets/relations/queries.svg)

**What it means.** Consumer definition to queried interface or dataset. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// queries interface of (queries) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "queries interface of" @from_side -> @to_side {
        kind: queries;
    }
}

view picture "queries interface of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### refresh depends on (`refresh`)

![What the “refresh depends on” line looks like](assets/relations/refresh.svg)

**What it means.** Persisted query result to a required source or refresh definition. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// refresh depends on (refresh) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "refresh depends on" @from_side -> @to_side {
        kind: refresh;
    }
}

view picture "refresh depends on" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### looks up using (`lookup`)

![What the “looks up using” line looks like](assets/relations/lookup.svg)

**What it means.** Definition to lookup/reference representation it uses. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// looks up using (lookup) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "looks up using" @from_side -> @to_side {
        kind: lookup;
    }
}

view picture "looks up using" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### uses resource (`uses`)

![What the “uses resource” line looks like](assets/relations/uses.svg)

**What it means.** Software or activity definition to required resource. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// uses resource (uses) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "uses resource" @from_side -> @to_side {
        kind: uses;
    }
}

view picture "uses resource" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### aliases (`aliases`)

![What the “aliases” line looks like](assets/relations/aliases.svg)

**What it means.** Alias to its named referent. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// aliases (aliases) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "aliases" @from_side -> @to_side {
        kind: aliases;
    }
}

view picture "aliases" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### enforces constraint on (`enforces`)

![What the “enforces constraint on” line looks like](assets/relations/enforces.svg)

**What it means.** Enforcement object to the structure whose constraint it implements. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// enforces constraint on (enforces) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "enforces constraint on" @from_side -> @to_side {
        kind: enforces;
    }
}

view picture "enforces constraint on" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Realization (`uml.realization`)

![What the “Realization” line looks like](assets/relations/uml-realization.svg)

**What it means.** Realization. It ends with a triangle mark — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Realization (uml.realization) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.interface"; }
    relation shows "Realization" @from_side -> @to_side {
        kind: "uml.realization";
    }
}

view picture "Realization" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «deploy» (`uml.deploy`)

![What the “«deploy»” line looks like](assets/relations/uml-deploy.svg)

**What it means.** Deploys. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «deploy» (uml.deploy) between two elements.
data demo {
    object from_side "From" { kind: "uml.artifact"; }
    object to_side "To" { kind: "uml.node"; }
    relation shows "«deploy»" @from_side -> @to_side {
        kind: "uml.deploy";
    }
}

view picture "«deploy»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «manifest» (`uml.manifest`)

![What the “«manifest»” line looks like](assets/relations/uml-manifest.svg)

**What it means.** Manifests. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «manifest» (uml.manifest) between two elements.
data demo {
    object from_side "From" { kind: "uml.artifact"; }
    object to_side "To" { kind: "uml.artifact"; }
    relation shows "«manifest»" @from_side -> @to_side {
        kind: "uml.manifest";
    }
}

view picture "«manifest»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Delegation connector (`uml.delegation`)

![What the “Delegation connector” line looks like](assets/relations/uml-delegation.svg)

**What it means.** Delegates. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Delegation connector (uml.delegation) from a boundary port to an internal part.
data demo {
    object box "Box" { kind: "uml.component";
        ports { port api { direction: in; } }
        fields { field engine { x_part: { classifier: "Engine" }; } }
    }
    relation shows "Delegation connector" @box.api -> @box.engine {
        kind: "uml.delegation";
    }
}

view picture "Delegation connector" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «import» (`uml.import`)

![What the “«import»” line looks like](assets/relations/uml-import.svg)

**What it means.** Imports. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «import» (uml.import) between two elements.
data demo {
    object from_side "From" { kind: "uml.package"; }
    object to_side "To" { kind: "uml.package"; }
    relation shows "«import»" @from_side -> @to_side {
        kind: "uml.import";
    }
}

view picture "«import»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «access» (`uml.access`)

![What the “«access»” line looks like](assets/relations/uml-access.svg)

**What it means.** Accesses. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «access» (uml.access) between two elements.
data demo {
    object from_side "From" { kind: "uml.package"; }
    object to_side "To" { kind: "uml.package"; }
    relation shows "«access»" @from_side -> @to_side {
        kind: "uml.access";
    }
}

view picture "«access»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «merge» (`uml.merge`)

![What the “«merge»” line looks like](assets/relations/uml-merge.svg)

**What it means.** Merges. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «merge» (uml.merge) between two elements.
data demo {
    object from_side "From" { kind: "uml.package"; }
    object to_side "To" { kind: "uml.package"; }
    relation shows "«merge»" @from_side -> @to_side {
        kind: "uml.merge";
    }
}

view picture "«merge»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «apply» (`uml.application`)

![What the “«apply»” line looks like](assets/relations/uml-application.svg)

**What it means.** Applies. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «apply» (uml.application) between two elements.
data demo {
    object from_side "From" { kind: "uml.package"; }
    object to_side "To" { kind: "uml.package"; }
    relation shows "«apply»" @from_side -> @to_side {
        kind: "uml.application";
    }
}

view picture "«apply»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Dependency (`uml.dependency`)

![What the “Dependency” line looks like](assets/relations/uml-dependency.svg)

**What it means.** Dependency. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Dependency (uml.dependency) between two elements.
data demo {
    object from_side "From" { kind: "uml.class"; }
    object to_side "To" { kind: "uml.class"; }
    relation shows "Dependency" @from_side -> @to_side {
        kind: "uml.dependency";
    }
}

view picture "Dependency" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «include» (`uml.include`)

![What the “«include»” line looks like](assets/relations/uml-include.svg)

**What it means.** «include». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «include» (uml.include) between two elements.
data demo {
    object from_side "From" { kind: "uml.usecase"; }
    object to_side "To" { kind: "uml.usecase"; }
    relation shows "«include»" @from_side -> @to_side {
        kind: "uml.include";
    }
}

view picture "«include»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «extend» (`uml.extend`)

![What the “«extend»” line looks like](assets/relations/uml-extend.svg)

**What it means.** «extend». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «extend» (uml.extend) between two elements.
data demo {
    object from_side "From" { kind: "uml.usecase"; }
    object to_side "To" { kind: "uml.usecase"; }
    relation shows "«extend»" @from_side -> @to_side {
        kind: "uml.extend";
    }
}

view picture "«extend»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Satisfies (`req.satisfies`)

![What the “Satisfies” line looks like](assets/relations/req-satisfies.svg)

**What it means.** Satisfies. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Satisfies (req.satisfies) between two elements.
data demo {
    object from_side "From" { kind: "req.implementation"; }
    object to_side "To" { kind: "req.requirement";
        x_diagram: { code: "REQ-2"; text: "The system shall greet the user by name." };
    }
    relation shows "Satisfies" @from_side -> @to_side {
        kind: "req.satisfies";
    }
}

view picture "Satisfies" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Verifies (`req.verifies`)

![What the “Verifies” line looks like](assets/relations/req-verifies.svg)

**What it means.** Verifies. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Verifies (req.verifies) between two elements.
data demo {
    object from_side "From" { kind: "req.test"; }
    object to_side "To" { kind: "req.requirement";
        x_diagram: { code: "REQ-2"; text: "The system shall greet the user by name." };
    }
    relation shows "Verifies" @from_side -> @to_side {
        kind: "req.verifies";
    }
}

view picture "Verifies" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Derived from (`req.derives`)

![What the “Derived from” line looks like](assets/relations/req-derives.svg)

**What it means.** Derived from. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Derived from (req.derives) between two elements.
data demo {
    object from_side "From" { kind: "req.requirement";
        x_diagram: { code: "REQ-1"; text: "The system shall greet the user by name." };
    }
    object to_side "To" { kind: "req.requirement";
        x_diagram: { code: "REQ-2"; text: "The system shall greet the user by name." };
    }
    relation shows "Derived from" @from_side -> @to_side {
        kind: "req.derives";
    }
}

view picture "Derived from" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Dependency (`cmmn.dependency`)

![What the “Dependency” line looks like](assets/relations/cmmn-dependency.svg)

**What it means.** Depends. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Dependency (cmmn.dependency) between two elements.
data demo {
    object from_side "From" { kind: "cmmn.task"; }
    object to_side "To" { kind: "cmmn.task"; }
    relation shows "Dependency" @from_side -> @to_side {
        kind: "cmmn.dependency";
    }
}

view picture "Dependency" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Uses / interacts with (`c4.rel`)

![What the “Uses / interacts with” line looks like](assets/relations/c4-rel.svg)

**What it means.** Uses / interacts with. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Uses / interacts with (c4.rel) between two elements.
data demo {
    object from_side "From" { kind: "c4.person"; }
    object to_side "To" { kind: "c4.person"; }
    relation shows "Uses / interacts with" @from_side -> @to_side {
        kind: "c4.rel";
    }
}

view picture "Uses / interacts with" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data association (`bpmn.association`)

![What the “Data association” line looks like](assets/relations/bpmn-association.svg)

**What it means.** Associates. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Data association (bpmn.association) between two elements.
data demo {
    object from_side "From" { kind: "flow.dataobject"; }
    object to_side "To" { kind: "flow.start"; }
    relation shows "Data association" @from_side -> @to_side {
        kind: "bpmn.association";
    }
}

view picture "Data association" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «deriveReqt» (`sysml.derive`)

![What the “«deriveReqt»” line looks like](assets/relations/sysml-derive.svg)

**What it means.** «deriveReqt». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «deriveReqt» (sysml.derive) between two elements.
data demo {
    object from_side "From" { kind: "req.requirement"; x_diagram: { code: "REQ-1"; text: "The pump shall sustain rated flow." };}
    object to_side "To" { kind: "req.requirement"; x_diagram: { code: "REQ-2"; text: "The pump shall reach rated flow in 500 ms." };}
    relation shows "«deriveReqt»" @from_side -> @to_side {
        kind: "sysml.derive";
    }
}

view picture "«deriveReqt»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «satisfy» (`sysml.satisfy`)

![What the “«satisfy»” line looks like](assets/relations/sysml-satisfy.svg)

**What it means.** «satisfy». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «satisfy» (sysml.satisfy) between two elements.
data demo {
    object from_side "From" { kind: "sysml.block"; }
    object to_side "To" { kind: "req.requirement"; x_diagram: { code: "REQ-2"; text: "The pump shall sustain rated flow." };}
    relation shows "«satisfy»" @from_side -> @to_side {
        kind: "sysml.satisfy";
    }
}

view picture "«satisfy»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «verify» (`sysml.verify`)

![What the “«verify»” line looks like](assets/relations/sysml-verify.svg)

**What it means.** «verify». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «verify» (sysml.verify) between two elements.
data demo {
    object from_side "From" { kind: "sysml.testcase"; }
    object to_side "To" { kind: "req.requirement"; x_diagram: { code: "REQ-2"; text: "The pump shall sustain rated flow." };}
    relation shows "«verify»" @from_side -> @to_side {
        kind: "sysml.verify";
    }
}

view picture "«verify»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «refine» (`sysml.refine`)

![What the “«refine»” line looks like](assets/relations/sysml-refine.svg)

**What it means.** «refine». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «refine» (sysml.refine) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "«refine»" @from_side -> @to_side {
        kind: "sysml.refine";
    }
}

view picture "«refine»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «trace» (`sysml.trace`)

![What the “«trace»” line looks like](assets/relations/sysml-trace.svg)

**What it means.** «trace». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «trace» (sysml.trace) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "«trace»" @from_side -> @to_side {
        kind: "sysml.trace";
    }
}

view picture "«trace»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «copy» (`sysml.copy`)

![What the “«copy»” line looks like](assets/relations/sysml-copy.svg)

**What it means.** «copy». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «copy» (sysml.copy) between two elements.
data demo {
    object from_side "From" { kind: "req.requirement"; x_diagram: { code: "REQ-1"; text: "The pump shall sustain rated flow." };}
    object to_side "To" { kind: "req.requirement"; x_diagram: { code: "REQ-2"; text: "The pump shall sustain rated flow." };}
    relation shows "«copy»" @from_side -> @to_side {
        kind: "sysml.copy";
    }
}

view picture "«copy»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «master» (`sysml.master`)

![What the “«master»” line looks like](assets/relations/sysml-master.svg)

**What it means.** «master». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «master» (sysml.master) between two elements.
data demo {
    object from_side "From" { kind: "req.requirement"; x_diagram: { code: "REQ-1"; text: "The pump shall sustain rated flow." };}
    object to_side "To" { kind: "req.requirement"; x_diagram: { code: "REQ-2"; text: "The pump shall sustain rated flow." };}
    relation shows "«master»" @from_side -> @to_side {
        kind: "sysml.master";
    }
}

view picture "«master»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «allocate» (`sysml.allocate`)

![What the “«allocate»” line looks like](assets/relations/sysml-allocate.svg)

**What it means.** «allocate». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «allocate» (sysml.allocate) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "«allocate»" @from_side -> @to_side {
        kind: "sysml.allocate";
    }
}

view picture "«allocate»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «capabilityDependency» (`uaf.capabilitydependency`)

![What the “«capabilityDependency»” line looks like](assets/relations/uaf-capabilitydependency.svg)

**What it means.** «capabilityDependency». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «capabilityDependency» (uaf.capabilitydependency) between two elements.
data demo {
    object from_side "From" { kind: "uaf.capability"; }
    object to_side "To" { kind: "uaf.capability"; }
    relation shows "«capabilityDependency»" @from_side -> @to_side {
        kind: "uaf.capabilitydependency";
    }
}

view picture "«capabilityDependency»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «satisfiesCapability» (`uaf.satisfiescapability`)

![What the “«satisfiesCapability»” line looks like](assets/relations/uaf-satisfiescapability.svg)

**What it means.** «satisfiesCapability». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «satisfiesCapability» (uaf.satisfiescapability) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: "uaf.capability"; }
    relation shows "«satisfiesCapability»" @from_side -> @to_side {
        kind: "uaf.satisfiescapability";
    }
}

view picture "«satisfiesCapability»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «compliesWith» (`uaf.complieswith`)

![What the “«compliesWith»” line looks like](assets/relations/uaf-complieswith.svg)

**What it means.** «compliesWith». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «compliesWith» (uaf.complieswith) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: "uaf.standard"; }
    relation shows "«compliesWith»" @from_side -> @to_side {
        kind: "uaf.complieswith";
    }
}

view picture "«compliesWith»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «mitigates» (`uaf.mitigates`)

![What the “«mitigates»” line looks like](assets/relations/uaf-mitigates.svg)

**What it means.** «mitigates». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «mitigates» (uaf.mitigates) between two elements.
data demo {
    object from_side "From" { kind: "uaf.securitycontrol"; }
    object to_side "To" { kind: "uaf.threat"; }
    relation shows "«mitigates»" @from_side -> @to_side {
        kind: "uaf.mitigates";
    }
}

view picture "«mitigates»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «milestoneDependency» (`uaf.milestonedependency`)

![What the “«milestoneDependency»” line looks like](assets/relations/uaf-milestonedependency.svg)

**What it means.** «milestoneDependency». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «milestoneDependency» (uaf.milestonedependency) between two elements.
data demo {
    object from_side "From" { kind: "uaf.projectmilestone"; }
    object to_side "To" { kind: "uaf.projectmilestone"; }
    relation shows "«milestoneDependency»" @from_side -> @to_side {
        kind: "uaf.milestonedependency";
    }
}

view picture "«milestoneDependency»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### «supports» (`uaf.supports`)

![What the “«supports»” line looks like](assets/relations/uaf-supports.svg)

**What it means.** «supports». It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// «supports» (uaf.supports) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "«supports»" @from_side -> @to_side {
        kind: "uaf.supports";
    }
}

view picture "«supports»" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

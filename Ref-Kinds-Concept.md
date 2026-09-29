# Reference — Concept & model kinds

These kinds are for the *meaning* layer — the business ideas a diagram talks about, before anybody decides how to store or build them. Use them when the argument is "what do we mean by a customer?" rather than "which table is that in?". A concept diagram stays true even when the database underneath changes, which is exactly why you would draw one.

This page lists every **Concept** element kind in DDN — 69 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [ERD](Diagrams-ERD) · [ERD Notation](Diagrams-ERD-Notation) · [Fishbone](Diagrams-Fishbone) · [States](Diagrams-States) · [Decision tables](Diagrams-Decision-tables). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Unspecified object (`object`)](#unspecified-object-object)
- [Business entity / concept (`entity`)](#business-entity-/-concept-entity)
- [Relationship concept (`rel`)](#relationship-concept-rel)
- [Semantic domain (`domain`)](#semantic-domain-domain)
- [Glossary term (`term`)](#glossary-term-term)
- [Enumeration / code set (`enumeration`)](#enumeration-/-code-set-enumeration)
- [Business rule (`rule`)](#business-rule-rule)
- [Unit / quantity definition (`unit`)](#unit-/-quantity-definition-unit)
- [Aggregate definition (`aggregate`)](#aggregate-definition-aggregate)
- [Bounded context (`context`)](#bounded-context-context)
- [Representation binding (`binding`)](#representation-binding-binding)
- [Business identity definition (`identity`)](#business-identity-definition-identity)
- [Class (`uml.class`)](#class-umlclass)
- [Interface (`uml.interface`)](#interface-umlinterface)
- [Enumeration (`uml.enumeration`)](#enumeration-umlenumeration)
- [Package (`uml.package`)](#package-umlpackage)
- [Component (`uml.component`)](#component-umlcomponent)
- [Node (`uml.node`)](#node-umlnode)
- [Device (`uml.device`)](#device-umldevice)
- [Execution environment (`uml.executionenv`)](#execution-environment-umlexecutionenv)
- [Artifact (`uml.artifact`)](#artifact-umlartifact)
- [Collaboration (`uml.collaboration`)](#collaboration-umlcollaboration)
- [Metaclass (`uml.metaclass`)](#metaclass-umlmetaclass)
- [Stereotype (`uml.stereotype`)](#stereotype-umlstereotype)
- [Actor (`uml.actor`)](#actor-umlactor)
- [Use case (`uml.usecase`)](#use-case-umlusecase)
- [Entity (`chen.entity`)](#entity-chenentity)
- [Attribute (`chen.attribute`)](#attribute-chenattribute)
- [Relationship (`chen.association`)](#relationship-chenassociation)
- [Effect under investigation (`quality.effect`)](#effect-under-investigation-qualityeffect)
- [Cause category (`quality.category`)](#cause-category-qualitycategory)
- [Possible contributing cause (`quality.cause`)](#possible-contributing-cause-qualitycause)
- [Initial state marker (`state.initial`)](#initial-state-marker-stateinitial)
- [Lifecycle state (`state.state`)](#lifecycle-state-statestate)
- [Terminal state (`state.final`)](#terminal-state-statefinal)
- [Shallow history pseudostate (`state.history_shallow`)](#shallow-history-pseudostate-statehistory_shallow)
- [Deep history pseudostate (`state.history_deep`)](#deep-history-pseudostate-statehistory_deep)
- [Junction pseudostate (`state.junction`)](#junction-pseudostate-statejunction)
- [Choice pseudostate (`state.choice`)](#choice-pseudostate-statechoice)
- [Entry point pseudostate (`state.entrypoint`)](#entry-point-pseudostate-stateentrypoint)
- [Exit point pseudostate (`state.exitpoint`)](#exit-point-pseudostate-stateexitpoint)
- [Fork/join synchronization bar (`state.forkjoin`)](#fork/join-synchronization-bar-stateforkjoin)
- [Terminate pseudostate (`state.terminate`)](#terminate-pseudostate-stateterminate)
- [Decision rule (`rule.row`)](#decision-rule-rulerow)
- [Use-case subject (`uml.subject`)](#use-case-subject-umlsubject)
- [Component (`c4.component`)](#component-c4component)
- [Event (`epk.event`)](#event-epkevent)
- [Constraint block (`sysml.constraint`)](#constraint-block-sysmlconstraint)
- [Basic event (`tree.event`)](#basic-event-treeevent)
- [Family person (`family.person`)](#family-person-familyperson)
- [Partnership union (`family.union`)](#partnership-union-familyunion)
- [Flow specification (`sysml.flowspec`)](#flow-specification-sysmlflowspec)
- [Service contract (`soaml.servicecontract`)](#service-contract-soamlservicecontract)
- [Capability (`soaml.capability`)](#capability-soamlcapability)
- [Milestone (`soaml.milestone`)](#milestone-soamlmilestone)
- [Capability (`uaf.capability`)](#capability-uafcapability)
- [Strategic phase (`uaf.strategicphase`)](#strategic-phase-uafstrategicphase)
- [Architecture description (`uaf.archdesc`)](#architecture-description-uafarchdesc)
- [Viewpoint (`uaf.viewpoint`)](#viewpoint-uafviewpoint)
- [Model reference (`uaf.modelref`)](#model-reference-uafmodelref)
- [HMSC reference (`msc.hmscref`)](#hmsc-reference-mschmscref)
- [Place (`petri.place`)](#place-petriplace)
- [Entity type (`orm.entitytype`)](#entity-type-ormentitytype)
- [Fact type (`orm.facttype`)](#fact-type-ormfacttype)
- [Inventory (`vsm.inventory`)](#inventory-vsminventory)
- [Supermarket (`vsm.supermarket`)](#supermarket-vsmsupermarket)
- [Kaizen burst (`vsm.kaizen`)](#kaizen-burst-vsmkaizen)
- [Signal (`sdl.signal`)](#signal-sdlsignal)
- [Signal set (`sdl.signalset`)](#signal-set-sdlsignalset)

---

### Unspecified object (`object`)

![The Unspecified object symbol](assets/kinds/object.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Named sketch element whose implementation kind is undecided.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Unspecified object (object) on its own, drawn by the default graph view.
data demo {
    object example "Unspecified object" { kind: object; }
}

view picture "Unspecified object" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business entity / concept (`entity`)

![The Business entity / concept symbol](assets/kinds/entity.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A business meaning independent of a storage representation.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business entity / concept (entity) on its own, drawn by the default graph view.
data demo {
    object example "Business entity / concept" { kind: entity; }
}

view picture "Business entity / concept" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Relationship concept (`rel`)

![The Relationship concept symbol](assets/kinds/rel.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named business association that can carry properties.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Relationship concept (rel) on its own, drawn by the default graph view.
data demo {
    object example "Relationship concept" { kind: rel; }
}

view picture "Relationship concept" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Semantic domain (`domain`)

![The Semantic domain symbol](assets/kinds/domain.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Shared meaning and constraints, before any platform datatype is chosen.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Semantic domain (domain) on its own, drawn by the default graph view.
data demo {
    object example "Semantic domain" { kind: domain; }
}

view picture "Semantic domain" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Glossary term (`term`)

![The Glossary term symbol](assets/kinds/term.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A defined term and its aliases, distinct from its implementations.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Glossary term (term) on its own, drawn by the default graph view.
data demo {
    object example "Glossary term" { kind: term; }
}

view picture "Glossary term" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Enumeration / code set (`enumeration`)

![The Enumeration / code set symbol](assets/kinds/enumeration.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named set of values with meaning and optional evolution rules.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Enumeration / code set (enumeration) on its own, drawn by the default graph view.
data demo {
    object example "Enumeration / code set" { kind: enumeration; }
}

view picture "Enumeration / code set" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business rule (`rule`)

![The Business rule symbol](assets/kinds/rule.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A condition or invariant stated independently of enforcement.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business rule (rule) on its own, drawn by the default graph view.
data demo {
    object example "Business rule" { kind: rule; }
}

view picture "Business rule" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Unit / quantity definition (`unit`)

![The Unit / quantity definition symbol](assets/kinds/unit.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A measurement meaning with unit and conversion policy.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Unit / quantity definition (unit) on its own, drawn by the default graph view.
data demo {
    object example "Unit / quantity definition" { kind: unit; }
}

view picture "Unit / quantity definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Aggregate definition (`aggregate`)

![The Aggregate definition symbol](assets/kinds/aggregate.svg)

**What it looks like.** Drawn as a frame shape in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A business consistency grouping; not an automatic shard or transaction.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Aggregate definition (aggregate) on its own, drawn by the default graph view.
data demo {
    object example "Aggregate definition" { kind: aggregate; }
}

view picture "Aggregate definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Bounded context (`context`)

![The Bounded context symbol](assets/kinds/context.svg)

**What it looks like.** Drawn as a frame shape in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** The scope in which a business model has an agreed meaning.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Bounded context (context) on its own, drawn by the default graph view.
data demo {
    object example "Bounded context" { kind: context; }
}

view picture "Bounded context" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Representation binding (`binding`)

![The Representation binding symbol](assets/kinds/binding.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Mapping from a semantic domain to a platform-specific representation.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Representation binding (binding) on its own, drawn by the default graph view.
data demo {
    object example "Representation binding" { kind: binding; }
}

view picture "Representation binding" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business identity definition (`identity`)

![The Business identity definition symbol](assets/kinds/identity.svg)

**What it looks like.** Drawn as a titled card in the Concept family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Named identity semantics, scope and composition independent of SQL keys.

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business identity definition (identity) on its own, drawn by the default graph view.
data demo {
    object example "Business identity definition" { kind: identity; }
}

view picture "Business identity definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Class (`uml.class`)

![The Class symbol](assets/kinds/uml-class.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Class — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Class (uml.class) on its own, drawn by the default graph view.
data demo {
    object example "Class" { kind: "uml.class"; }
}

view picture "Class" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Interface (`uml.interface`)

![The Interface symbol](assets/kinds/uml-interface.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Interface — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Interface (uml.interface) on its own, drawn by the default graph view.
data demo {
    object example "Interface" { kind: "uml.interface"; }
}

view picture "Interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Enumeration (`uml.enumeration`)

![The Enumeration symbol](assets/kinds/uml-enumeration.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Enumeration — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Enumeration (uml.enumeration) on its own, drawn by the default graph view.
data demo {
    object example "Enumeration" { kind: "uml.enumeration"; }
}

view picture "Enumeration" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Package (`uml.package`)

![The Package symbol](assets/kinds/uml-package.svg)

**What it looks like.** Drawn as a folder-shaped tab. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Package — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Package (uml.package) on its own, drawn by the default graph view.
data demo {
    object example "Package" { kind: "uml.package"; }
}

view picture "Package" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Component (`uml.component`)

![The Component symbol](assets/kinds/uml-component.svg)

**What it looks like.** Drawn as a rectangle with the component “plug” tabs. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Component — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Component (uml.component) on its own, drawn by the default graph view.
data demo {
    object example "Component" { kind: "uml.component"; }
}

view picture "Component" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Node (`uml.node`)

![The Node symbol](assets/kinds/uml-node.svg)

**What it looks like.** Drawn as a node3d shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Node — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Node (uml.node) on its own, drawn by the default graph view.
data demo {
    object example "Node" { kind: "uml.node"; }
}

view picture "Node" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Device (`uml.device`)

![The Device symbol](assets/kinds/uml-device.svg)

**What it looks like.** Drawn as a node3d shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Device — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Device (uml.device) on its own, drawn by the default graph view.
data demo {
    object example "Device" { kind: "uml.device"; }
}

view picture "Device" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Execution environment (`uml.executionenv`)

![The Execution environment symbol](assets/kinds/uml-executionenv.svg)

**What it looks like.** Drawn as a node3d shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Execution environment — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Execution environment (uml.executionenv) on its own, drawn by the default graph view.
data demo {
    object example "Execution environment" { kind: "uml.executionenv"; }
}

view picture "Execution environment" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Artifact (`uml.artifact`)

![The Artifact symbol](assets/kinds/uml-artifact.svg)

**What it looks like.** Drawn as a artifact shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Artifact — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Artifact (uml.artifact) on its own, drawn by the default graph view.
data demo {
    object example "Artifact" { kind: "uml.artifact"; }
}

view picture "Artifact" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Collaboration (`uml.collaboration`)

![The Collaboration symbol](assets/kinds/uml-collaboration.svg)

**What it looks like.** Drawn as a collab shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Collaboration — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Collaboration (uml.collaboration) on its own, drawn by the default graph view.
data demo {
    object example "Collaboration" { kind: "uml.collaboration"; }
}

view picture "Collaboration" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Metaclass (`uml.metaclass`)

![The Metaclass symbol](assets/kinds/uml-metaclass.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Metaclass — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Metaclass (uml.metaclass) on its own, drawn by the default graph view.
data demo {
    object example "Metaclass" { kind: "uml.metaclass"; }
}

view picture "Metaclass" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Stereotype (`uml.stereotype`)

![The Stereotype symbol](assets/kinds/uml-stereotype.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Stereotype — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Stereotype (uml.stereotype) on its own, drawn by the default graph view.
data demo {
    object example "Stereotype" { kind: "uml.stereotype"; }
}

view picture "Stereotype" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Actor (`uml.actor`)

![The Actor symbol](assets/kinds/uml-actor.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Actor — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Actor (uml.actor) on its own, drawn by the default graph view.
data demo {
    object example "Actor" { kind: "uml.actor"; }
}

view picture "Actor" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Use case (`uml.usecase`)

![The Use case symbol](assets/kinds/uml-usecase.svg)

**What it looks like.** Drawn as an ellipse. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Use case — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Use case (uml.usecase) on its own, drawn by the default graph view.
data demo {
    object example "Use case" { kind: "uml.usecase"; }
}

view picture "Use case" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Entity (`chen.entity`)

![The Entity symbol](assets/kinds/chen-entity.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Entity — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `chen.basic@1`, `chen.binary@2`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Entity (chen.entity) on its own, drawn by the default graph view.
data demo {
    object example "Entity" { kind: "chen.entity"; }
}

view picture "Entity" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Attribute (`chen.attribute`)

![The Attribute symbol](assets/kinds/chen-attribute.svg)

**What it looks like.** Drawn as an ellipse. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Attribute — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `chen.basic@1`, `chen.binary@2`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Attribute (chen.attribute) on its own, drawn by the default graph view.
data demo {
    object example "Attribute" { kind: "chen.attribute"; }
}

view picture "Attribute" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Relationship (`chen.association`)

![The Relationship symbol](assets/kinds/chen-association.svg)

**What it looks like.** Drawn as a diamond. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Relationship — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `chen.basic@1`, `chen.binary@2`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Relationship (chen.association) on its own, drawn by the default graph view.
data demo {
    object example "Relationship" { kind: "chen.association"; }
}

view picture "Relationship" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Effect under investigation (`quality.effect`)

![The Effect under investigation symbol](assets/kinds/quality-effect.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Effect under investigation — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Effect under investigation (quality.effect) on its own, drawn by the default graph view.
data demo {
    object example "Effect under investigation" { kind: "quality.effect"; }
}

view picture "Effect under investigation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Cause category (`quality.category`)

![The Cause category symbol](assets/kinds/quality-category.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Cause category — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Cause category (quality.category) on its own, drawn by the default graph view.
data demo {
    object example "Cause category" { kind: "quality.category"; }
}

view picture "Cause category" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Possible contributing cause (`quality.cause`)

![The Possible contributing cause symbol](assets/kinds/quality-cause.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Possible contributing cause — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Possible contributing cause (quality.cause) on its own, drawn by the default graph view.
data demo {
    object example "Possible contributing cause" { kind: "quality.cause"; }
}

view picture "Possible contributing cause" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Initial state marker (`state.initial`)

![The Initial state marker symbol](assets/kinds/state-initial.svg)

**What it looks like.** Drawn as a small filled dot. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Initial state marker — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Initial state marker (state.initial) on its own, drawn by the default graph view.
data demo {
    object example "Initial state marker" { kind: "state.initial"; }
}

view picture "Initial state marker" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Lifecycle state (`state.state`)

![The Lifecycle state symbol](assets/kinds/state-state.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Lifecycle state — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Lifecycle state (state.state) on its own, drawn by the default graph view.
data demo {
    object example "Lifecycle state" { kind: "state.state"; }
}

view picture "Lifecycle state" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Terminal state (`state.final`)

![The Terminal state symbol](assets/kinds/state-final.svg)

**What it looks like.** Drawn as a filled dot inside a ring. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Terminal state — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Terminal state (state.final) on its own, drawn by the default graph view.
data demo {
    object example "Terminal state" { kind: "state.final"; }
}

view picture "Terminal state" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Shallow history pseudostate (`state.history_shallow`)

![The Shallow history pseudostate symbol](assets/kinds/state-history_shallow.svg)

**What it looks like.** Drawn as a history shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Shallow history pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Shallow history pseudostate (state.history_shallow) on its own, drawn by the default graph view.
data demo {
    object example "Shallow history pseudostate" { kind: "state.history_shallow"; }
}

view picture "Shallow history pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Deep history pseudostate (`state.history_deep`)

![The Deep history pseudostate symbol](assets/kinds/state-history_deep.svg)

**What it looks like.** Drawn as a history shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Deep history pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Deep history pseudostate (state.history_deep) on its own, drawn by the default graph view.
data demo {
    object example "Deep history pseudostate" { kind: "state.history_deep"; }
}

view picture "Deep history pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Junction pseudostate (`state.junction`)

![The Junction pseudostate symbol](assets/kinds/state-junction.svg)

**What it looks like.** Drawn as a junction shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Junction pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Junction pseudostate (state.junction) on its own, drawn by the default graph view.
data demo {
    object example "Junction pseudostate" { kind: "state.junction"; }
}

view picture "Junction pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Choice pseudostate (`state.choice`)

![The Choice pseudostate symbol](assets/kinds/state-choice.svg)

**What it looks like.** Drawn as a choice shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Choice pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Choice pseudostate (state.choice) on its own, drawn by the default graph view.
data demo {
    object example "Choice pseudostate" { kind: "state.choice"; }
}

view picture "Choice pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Entry point pseudostate (`state.entrypoint`)

![The Entry point pseudostate symbol](assets/kinds/state-entrypoint.svg)

**What it looks like.** Drawn as a entrypoint shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Entry point pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Entry point pseudostate (state.entrypoint) on its own, drawn by the default graph view.
data demo {
    object example "Entry point pseudostate" { kind: "state.entrypoint"; }
}

view picture "Entry point pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Exit point pseudostate (`state.exitpoint`)

![The Exit point pseudostate symbol](assets/kinds/state-exitpoint.svg)

**What it looks like.** Drawn as a exitpoint shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Exit point pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Exit point pseudostate (state.exitpoint) on its own, drawn by the default graph view.
data demo {
    object example "Exit point pseudostate" { kind: "state.exitpoint"; }
}

view picture "Exit point pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Fork/join synchronization bar (`state.forkjoin`)

![The Fork/join synchronization bar symbol](assets/kinds/state-forkjoin.svg)

**What it looks like.** Drawn as a forkbar shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Fork/join synchronization bar — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Fork/join synchronization bar (state.forkjoin) on its own, drawn by the default graph view.
data demo {
    object example "Fork/join synchronization bar" { kind: "state.forkjoin"; }
}

view picture "Fork/join synchronization bar" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Terminate pseudostate (`state.terminate`)

![The Terminate pseudostate symbol](assets/kinds/state-terminate.svg)

**What it looks like.** Drawn as a terminate shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Terminate pseudostate — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `state.flat@1`, `state.composite@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Terminate pseudostate (state.terminate) on its own, drawn by the default graph view.
data demo {
    object example "Terminate pseudostate" { kind: "state.terminate"; }
}

view picture "Terminate pseudostate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision rule (`rule.row`)

![The Decision rule symbol](assets/kinds/rule-row.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Decision rule — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision rule (rule.row) on its own, drawn by the default graph view.
data demo {
    object example "Decision rule" { kind: "rule.row"; }
}

view picture "Decision rule" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Use-case subject (`uml.subject`)

![The Use-case subject symbol](assets/kinds/uml-subject.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Use-case subject — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uml.structure@1`, `uml.structure@2`, `uml.deployment@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Use-case subject (uml.subject) on its own, drawn by the default graph view.
data demo {
    object example "Use-case subject" { kind: "uml.subject"; }
}

view picture "Use-case subject" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Component (`c4.component`)

![The Component symbol](assets/kinds/c4-component.svg)

**What it looks like.** Drawn as a rectangle with the component “plug” tabs. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Component — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `c4.context@1`, `c4.container@1`, `c4.component@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Component (c4.component) on its own, drawn by the default graph view.
data demo {
    object example "Component" { kind: "c4.component"; }
}

view picture "Component" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Event (`epk.event`)

![The Event symbol](assets/kinds/epk-event.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Event — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Event (epk.event) on its own, drawn by the default graph view.
data demo {
    object example "Event" { kind: "epk.event"; }
}

view picture "Event" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Constraint block (`sysml.constraint`)

![The Constraint block symbol](assets/kinds/sysml-constraint.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Constraint block — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `sysml.bdd@1`, `sysml.ibd@1`, `sysml.parametric@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Constraint block (sysml.constraint) on its own, drawn by the default graph view.
data demo {
    object example "Constraint block" { kind: "sysml.constraint"; }
}

view picture "Constraint block" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Basic event (`tree.event`)

![The Basic event symbol](assets/kinds/tree-event.svg)

**What it looks like.** Drawn as a small circle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Basic event — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Basic event (tree.event) on its own, drawn by the default graph view.
data demo {
    object example "Basic event" { kind: "tree.event"; }
}

view picture "Basic event" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Family person (`family.person`)

![The Family person symbol](assets/kinds/family-person.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Family person — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `family.tree@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Family person (family.person) on its own, drawn by the default graph view.
data demo {
    object example "Family person" { kind: "family.person"; }
}

view picture "Family person" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Partnership union (`family.union`)

![The Partnership union symbol](assets/kinds/family-union.svg)

**What it looks like.** Drawn as a small circle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Partnership union — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `family.tree@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Partnership union (family.union) on its own, drawn by the default graph view.
data demo {
    object example "Partnership union" { kind: "family.union"; }
}

view picture "Partnership union" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Flow specification (`sysml.flowspec`)

![The Flow specification symbol](assets/kinds/sysml-flowspec.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Flow specification — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `sysml.bdd@1`, `sysml.ibd@1`, `sysml.parametric@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Flow specification (sysml.flowspec) on its own, drawn by the default graph view.
data demo {
    object example "Flow specification" { kind: "sysml.flowspec"; }
}

view picture "Flow specification" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Service contract (`soaml.servicecontract`)

![The Service contract symbol](assets/kinds/soaml-servicecontract.svg)

**What it looks like.** Drawn as a collab shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Service contract — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Service contract (soaml.servicecontract) on its own, drawn by the default graph view.
data demo {
    object example "Service contract" { kind: "soaml.servicecontract"; }
}

view picture "Service contract" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Capability (`soaml.capability`)

![The Capability symbol](assets/kinds/soaml-capability.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Capability — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Capability (soaml.capability) on its own, drawn by the default graph view.
data demo {
    object example "Capability" { kind: "soaml.capability"; }
}

view picture "Capability" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Milestone (`soaml.milestone`)

![The Milestone symbol](assets/kinds/soaml-milestone.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Milestone — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Milestone (soaml.milestone) on its own, drawn by the default graph view.
data demo {
    object example "Milestone" { kind: "soaml.milestone"; }
}

view picture "Milestone" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Capability (`uaf.capability`)

![The Capability symbol](assets/kinds/uaf-capability.svg)

**What it looks like.** Drawn as a tag shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Capability — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Capability (uaf.capability) on its own, drawn by the default graph view.
data demo {
    object example "Capability" { kind: "uaf.capability"; }
}

view picture "Capability" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Strategic phase (`uaf.strategicphase`)

![The Strategic phase symbol](assets/kinds/uaf-strategicphase.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Strategic phase — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Strategic phase (uaf.strategicphase) on its own, drawn by the default graph view.
data demo {
    object example "Strategic phase" { kind: "uaf.strategicphase"; }
}

view picture "Strategic phase" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Architecture description (`uaf.archdesc`)

![The Architecture description symbol](assets/kinds/uaf-archdesc.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Architecture description — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Architecture description (uaf.archdesc) on its own, drawn by the default graph view.
data demo {
    object example "Architecture description" { kind: "uaf.archdesc"; }
}

view picture "Architecture description" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Viewpoint (`uaf.viewpoint`)

![The Viewpoint symbol](assets/kinds/uaf-viewpoint.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Viewpoint — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Viewpoint (uaf.viewpoint) on its own, drawn by the default graph view.
data demo {
    object example "Viewpoint" { kind: "uaf.viewpoint"; }
}

view picture "Viewpoint" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Model reference (`uaf.modelref`)

![The Model reference symbol](assets/kinds/uaf-modelref.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Model reference — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Model reference (uaf.modelref) on its own, drawn by the default graph view.
data demo {
    object example "Model reference" { kind: "uaf.modelref"; }
}

view picture "Model reference" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### HMSC reference (`msc.hmscref`)

![The HMSC reference symbol](assets/kinds/msc-hmscref.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** HMSC reference — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `msc.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One HMSC reference (msc.hmscref) on its own, drawn by the default graph view.
data demo {
    object example "HMSC reference" { kind: "msc.hmscref"; }
}

view picture "HMSC reference" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Place (`petri.place`)

![The Place symbol](assets/kinds/petri-place.svg)

**What it looks like.** Drawn as a small circle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Place — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `petri.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Place (petri.place) on its own, drawn by the default graph view.
data demo {
    object example "Place" { kind: "petri.place"; }
}

view picture "Place" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Entity type (`orm.entitytype`)

![The Entity type symbol](assets/kinds/orm-entitytype.svg)

**What it looks like.** Drawn as an ellipse. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Entity type — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `orm.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Entity type (orm.entitytype) on its own, drawn by the default graph view.
data demo {
    object example "Entity type" { kind: "orm.entitytype"; }
}

view picture "Entity type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Fact type (`orm.facttype`)

![The Fact type symbol](assets/kinds/orm-facttype.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Fact type — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `orm.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Fact type (orm.facttype) on its own, drawn by the default graph view.
data demo {
    object example "Fact type" { kind: "orm.facttype"; }
}

view picture "Fact type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Inventory (`vsm.inventory`)

![The Inventory symbol](assets/kinds/vsm-inventory.svg)

**What it looks like.** Drawn as a triangledown shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Inventory — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Inventory (vsm.inventory) on its own, drawn by the default graph view.
data demo {
    object example "Inventory" { kind: "vsm.inventory"; }
}

view picture "Inventory" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Supermarket (`vsm.supermarket`)

![The Supermarket symbol](assets/kinds/vsm-supermarket.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Supermarket — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Supermarket (vsm.supermarket) on its own, drawn by the default graph view.
data demo {
    object example "Supermarket" { kind: "vsm.supermarket"; }
}

view picture "Supermarket" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Kaizen burst (`vsm.kaizen`)

![The Kaizen burst symbol](assets/kinds/vsm-kaizen.svg)

**What it looks like.** Drawn as a burst shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Kaizen burst — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Kaizen burst (vsm.kaizen) on its own, drawn by the default graph view.
data demo {
    object example "Kaizen burst" { kind: "vsm.kaizen"; }
}

view picture "Kaizen burst" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Signal (`sdl.signal`)

![The Signal symbol](assets/kinds/sdl-signal.svg)

**What it looks like.** Drawn as a sendpent shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Signal — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Signal (sdl.signal) on its own, drawn by the default graph view.
data demo {
    object example "Signal" { kind: "sdl.signal"; }
}

view picture "Signal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Signal set (`sdl.signalset`)

![The Signal set symbol](assets/kinds/sdl-signalset.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Signal set — a concept kind..

**Where it shows up.** diagram pages: [ERD](Diagrams-ERD), [ERD Notation](Diagrams-ERD-Notation), [Fishbone](Diagrams-Fishbone), [States](Diagrams-States), [Decision tables](Diagrams-Decision-tables); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description` and `meaning` (plain-language definition), `aliases` (other names people use), `level` (concept / definition / instance), `maturity` (draft → approved), and a stable `uid` so renames don’t break links.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Signal set (sdl.signalset) on its own, drawn by the default graph view.
data demo {
    object example "Signal set" { kind: "sdl.signalset"; }
}

view picture "Signal set" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

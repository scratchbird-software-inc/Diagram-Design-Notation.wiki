# Reference — Governance & responsibility kinds

These kinds name the *who and the rules*: organizations, teams, roles, contracts, policies, classifications, entitlements. Governance relations (who owns what, which policy applies where) turn a picture of boxes into a picture of accountability.

This page lists every **Governance** element kind in DDN — 47 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Matrices](Diagrams-Matrices) · [Architecture](Diagrams-Architecture) · [Trees](Diagrams-Trees). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Organization / party (`organization`)](#organization-/-party-organization)
- [Team / owner group (`team`)](#team-/-owner-group-team)
- [Role / principal (`role`)](#role-/-principal-role)
- [Data contract (`dct`)](#data-contract-dct)
- [Governance policy (`gpo`)](#governance-policy-gpo)
- [Quality assertion (`qlr`)](#quality-assertion-qlr)
- [Service-level objective / agreement (`slo`)](#service-level-objective-/-agreement-slo)
- [Entitlement / grant (`entl`)](#entitlement-/-grant-entl)
- [Classification definition (`cls`)](#classification-definition-cls)
- [Provenance record (`prv`)](#provenance-record-prv)
- [Deletion / legal-hold instruction (`dcl`)](#deletion-/-legal-hold-instruction-dcl)
- [Requirement (`req.requirement`)](#requirement-reqrequirement)
- [Verification case (`req.test`)](#verification-case-reqtest)
- [Implementation element (`req.implementation`)](#implementation-element-reqimplementation)
- [Responsible role (`analysis.role`)](#responsible-role-analysisrole)
- [Person (`c4.person`)](#person-c4person)
- [Connector (`epk.connector`)](#connector-epkconnector)
- [Business actor (`archi.business_actor`)](#business-actor-archibusiness_actor)
- [Business role (`archi.business_role`)](#business-role-archibusiness_role)
- [Business process (`archi.business_process`)](#business-process-archibusiness_process)
- [Business service (`archi.business_service`)](#business-service-archibusiness_service)
- [Business interface (`archi.business_interface`)](#business-interface-archibusiness_interface)
- [Test case (`sysml.testcase`)](#test-case-sysmltestcase)
- [Decision (`dmn.decision`)](#decision-dmndecision)
- [Business knowledge model (`dmn.bkm`)](#business-knowledge-model-dmnbkm)
- [Decision service (`dmn.decisionservice`)](#decision-service-dmndecisionservice)
- [Enterprise goal (`uaf.enterprisegoal`)](#enterprise-goal-uafenterprisegoal)
- [Enterprise vision (`uaf.enterprisevision`)](#enterprise-vision-uafenterprisevision)
- [Service policy (`uaf.servicepolicy`)](#service-policy-uafservicepolicy)
- [Person (`uaf.person`)](#person-uafperson)
- [Organization (`uaf.organization`)](#organization-uaforganization)
- [Post (`uaf.post`)](#post-uafpost)
- [Responsibility (`uaf.responsibility`)](#responsibility-uafresponsibility)
- [Security element (`uaf.securityelement`)](#security-element-uafsecurityelement)
- [Security control (`uaf.securitycontrol`)](#security-control-uafsecuritycontrol)
- [Threat (`uaf.threat`)](#threat-uafthreat)
- [Asset (`uaf.asset`)](#asset-uafasset)
- [Standard (`uaf.standard`)](#standard-uafstandard)
- [Standard collection (`uaf.standardcollection`)](#standard-collection-uafstandardcollection)
- [Protocol (`uaf.protocol`)](#protocol-uafprotocol)
- [Actual organization (`uaf.actualorganization`)](#actual-organization-uafactualorganization)
- [Actual person (`uaf.actualperson`)](#actual-person-uafactualperson)
- [Organizational unit (`epk.orgunit`)](#organizational-unit-epkorgunit)
- [Role (`epk.role`)](#role-epkrole)
- [Customer / supplier (`vsm.customer`)](#customer-/-supplier-vsmcustomer)
- [Production control (`vsm.control`)](#production-control-vsmcontrol)
- [Operator (`vsm.operator`)](#operator-vsmoperator)

---

### Organization / party (`organization`)

![The Organization / party symbol](assets/kinds/organization.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A party with an explicit responsibility or contractual role.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Organization / party (organization) on its own, drawn by the default graph view.
data demo {
    object example "Organization / party" { kind: organization; }
}

view picture "Organization / party" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Team / owner group (`team`)

![The Team / owner group symbol](assets/kinds/team.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named ownership or operational responsibility group.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Team / owner group (team) on its own, drawn by the default graph view.
data demo {
    object example "Team / owner group" { kind: team; }
}

view picture "Team / owner group" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Role / principal (`role`)

![The Role / principal symbol](assets/kinds/role.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An actor or access role; avoid exposing unnecessary personal data.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Role / principal (role) on its own, drawn by the default graph view.
data demo {
    object example "Role / principal" { kind: role; }
}

view picture "Role / principal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Data contract (`dct`)

![The Data contract symbol](assets/kinds/dct.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A versioned agreement covering structure, semantics and expectations.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data contract (dct) on its own, drawn by the default graph view.
data demo {
    object example "Data contract" { kind: dct; }
}

view picture "Data contract" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Governance policy (`gpo`)

![The Governance policy symbol](assets/kinds/gpo.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A policy definition and explicit applicability relationships.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Governance policy (gpo) on its own, drawn by the default graph view.
data demo {
    object example "Governance policy" { kind: gpo; }
}

view picture "Governance policy" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Quality assertion (`qlr`)

![The Quality assertion symbol](assets/kinds/qlr.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named, measurable assertion with threshold, scope and enforcement.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Quality assertion (qlr) on its own, drawn by the default graph view.
data demo {
    object example "Quality assertion" { kind: qlr; }
}

view picture "Quality assertion" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Service-level objective / agreement (`slo`)

![The Service-level objective / agreement symbol](assets/kinds/slo.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named operational target with units, window and evidence.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Service-level objective / agreement (slo) on its own, drawn by the default graph view.
data demo {
    object example "Service-level objective / agreement" { kind: slo; }
}

view picture "Service-level objective / agreement" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Entitlement / grant (`entl`)

![The Entitlement / grant symbol](assets/kinds/entl.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An access authorization definition and its scope.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Entitlement / grant (entl) on its own, drawn by the default graph view.
data demo {
    object example "Entitlement / grant" { kind: entl; }
}

view picture "Entitlement / grant" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Classification definition (`cls`)

![The Classification definition symbol](assets/kinds/cls.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A sensitivity or handling category; jurisdiction and policy are separate.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Classification definition (cls) on its own, drawn by the default graph view.
data demo {
    object example "Classification definition" { kind: cls; }
}

view picture "Classification definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Provenance record (`prv`)

![The Provenance record symbol](assets/kinds/prv.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Evidence linking sources, activities, outputs and responsible parties.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Provenance record (prv) on its own, drawn by the default graph view.
data demo {
    object example "Provenance record" { kind: prv; }
}

view picture "Provenance record" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Deletion / legal-hold instruction (`dcl`)

![The Deletion / legal-hold instruction symbol](assets/kinds/dcl.svg)

**What it looks like.** Drawn as a titled card in the Governance family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A scoped deletion, preservation or exception instruction.

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Deletion / legal-hold instruction (dcl) on its own, drawn by the default graph view.
data demo {
    object example "Deletion / legal-hold instruction" { kind: dcl; }
}

view picture "Deletion / legal-hold instruction" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Requirement (`req.requirement`)

![The Requirement symbol](assets/kinds/req-requirement.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Requirement — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Requirement (req.requirement) on its own, drawn by the default graph view.
data demo {
    object example "Requirement" { kind: "req.requirement";
        x_diagram: { code: "REQ-1"; text: "The system shall greet the user by name." };
    }
}

view picture "Requirement" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Verification case (`req.test`)

![The Verification case symbol](assets/kinds/req-test.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Verification case — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Verification case (req.test) on its own, drawn by the default graph view.
data demo {
    object example "Verification case" { kind: "req.test"; }
}

view picture "Verification case" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Implementation element (`req.implementation`)

![The Implementation element symbol](assets/kinds/req-implementation.svg)

**What it looks like.** Drawn as a rectangle with the component “plug” tabs. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Implementation element — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Implementation element (req.implementation) on its own, drawn by the default graph view.
data demo {
    object example "Implementation element" { kind: "req.implementation"; }
}

view picture "Implementation element" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Responsible role (`analysis.role`)

![The Responsible role symbol](assets/kinds/analysis-role.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Responsible role — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Responsible role (analysis.role) on its own, drawn by the default graph view.
data demo {
    object example "Responsible role" { kind: "analysis.role"; }
}

view picture "Responsible role" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Person (`c4.person`)

![The Person symbol](assets/kinds/c4-person.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Person — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `c4.context@1`, `c4.container@1`, `c4.component@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Person (c4.person) on its own, drawn by the default graph view.
data demo {
    object example "Person" { kind: "c4.person"; }
}

view picture "Person" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Connector (`epk.connector`)

![The Connector symbol](assets/kinds/epk-connector.svg)

**What it looks like.** Drawn as a small circle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Connector — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Connector (epk.connector) on its own, drawn by the default graph view.
data demo {
    object example "Connector" { kind: "epk.connector"; }
}

view picture "Connector" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business actor (`archi.business_actor`)

![The Business actor symbol](assets/kinds/archi-business_actor.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Business actor — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business actor (archi.business_actor) on its own, drawn by the default graph view.
data demo {
    object example "Business actor" { kind: "archi.business_actor"; }
}

view picture "Business actor" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business role (`archi.business_role`)

![The Business role symbol](assets/kinds/archi-business_role.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Business role — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business role (archi.business_role) on its own, drawn by the default graph view.
data demo {
    object example "Business role" { kind: "archi.business_role"; }
}

view picture "Business role" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business process (`archi.business_process`)

![The Business process symbol](assets/kinds/archi-business_process.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Business process — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business process (archi.business_process) on its own, drawn by the default graph view.
data demo {
    object example "Business process" { kind: "archi.business_process"; }
}

view picture "Business process" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business service (`archi.business_service`)

![The Business service symbol](assets/kinds/archi-business_service.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Business service — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business service (archi.business_service) on its own, drawn by the default graph view.
data demo {
    object example "Business service" { kind: "archi.business_service"; }
}

view picture "Business service" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business interface (`archi.business_interface`)

![The Business interface symbol](assets/kinds/archi-business_interface.svg)

**What it looks like.** Drawn as an ellipse. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Business interface — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business interface (archi.business_interface) on its own, drawn by the default graph view.
data demo {
    object example "Business interface" { kind: "archi.business_interface"; }
}

view picture "Business interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Test case (`sysml.testcase`)

![The Test case symbol](assets/kinds/sysml-testcase.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Test case — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `sysml.bdd@1`, `sysml.ibd@1`, `sysml.parametric@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Test case (sysml.testcase) on its own, drawn by the default graph view.
data demo {
    object example "Test case" { kind: "sysml.testcase"; }
}

view picture "Test case" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision (`dmn.decision`)

![The Decision symbol](assets/kinds/dmn-decision.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Decision — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `dmn.drd@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision (dmn.decision) on its own, drawn by the default graph view.
data demo {
    object example "Decision" { kind: "dmn.decision"; }
}

view picture "Decision" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Business knowledge model (`dmn.bkm`)

![The Business knowledge model symbol](assets/kinds/dmn-bkm.svg)

**What it looks like.** Drawn as a clippedcorner shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Business knowledge model — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `dmn.drd@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Business knowledge model (dmn.bkm) on its own, drawn by the default graph view.
data demo {
    object example "Business knowledge model" { kind: "dmn.bkm"; }
}

view picture "Business knowledge model" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision service (`dmn.decisionservice`)

![The Decision service symbol](assets/kinds/dmn-decisionservice.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Decision service — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `dmn.drd@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision service (dmn.decisionservice) on its own, drawn by the default graph view.
data demo {
    object example "Decision service" { kind: "dmn.decisionservice"; }
}

view picture "Decision service" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Enterprise goal (`uaf.enterprisegoal`)

![The Enterprise goal symbol](assets/kinds/uaf-enterprisegoal.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Enterprise goal — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Enterprise goal (uaf.enterprisegoal) on its own, drawn by the default graph view.
data demo {
    object example "Enterprise goal" { kind: "uaf.enterprisegoal"; }
}

view picture "Enterprise goal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Enterprise vision (`uaf.enterprisevision`)

![The Enterprise vision symbol](assets/kinds/uaf-enterprisevision.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Enterprise vision — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Enterprise vision (uaf.enterprisevision) on its own, drawn by the default graph view.
data demo {
    object example "Enterprise vision" { kind: "uaf.enterprisevision"; }
}

view picture "Enterprise vision" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Service policy (`uaf.servicepolicy`)

![The Service policy symbol](assets/kinds/uaf-servicepolicy.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Service policy — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Service policy (uaf.servicepolicy) on its own, drawn by the default graph view.
data demo {
    object example "Service policy" { kind: "uaf.servicepolicy"; }
}

view picture "Service policy" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Person (`uaf.person`)

![The Person symbol](assets/kinds/uaf-person.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Person — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Person (uaf.person) on its own, drawn by the default graph view.
data demo {
    object example "Person" { kind: "uaf.person"; }
}

view picture "Person" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Organization (`uaf.organization`)

![The Organization symbol](assets/kinds/uaf-organization.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Organization — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Organization (uaf.organization) on its own, drawn by the default graph view.
data demo {
    object example "Organization" { kind: "uaf.organization"; }
}

view picture "Organization" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Post (`uaf.post`)

![The Post symbol](assets/kinds/uaf-post.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Post — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Post (uaf.post) on its own, drawn by the default graph view.
data demo {
    object example "Post" { kind: "uaf.post"; }
}

view picture "Post" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Responsibility (`uaf.responsibility`)

![The Responsibility symbol](assets/kinds/uaf-responsibility.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Responsibility — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Responsibility (uaf.responsibility) on its own, drawn by the default graph view.
data demo {
    object example "Responsibility" { kind: "uaf.responsibility"; }
}

view picture "Responsibility" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Security element (`uaf.securityelement`)

![The Security element symbol](assets/kinds/uaf-securityelement.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Security element — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Security element (uaf.securityelement) on its own, drawn by the default graph view.
data demo {
    object example "Security element" { kind: "uaf.securityelement"; }
}

view picture "Security element" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Security control (`uaf.securitycontrol`)

![The Security control symbol](assets/kinds/uaf-securitycontrol.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Security control — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Security control (uaf.securitycontrol) on its own, drawn by the default graph view.
data demo {
    object example "Security control" { kind: "uaf.securitycontrol"; }
}

view picture "Security control" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Threat (`uaf.threat`)

![The Threat symbol](assets/kinds/uaf-threat.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Threat — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Threat (uaf.threat) on its own, drawn by the default graph view.
data demo {
    object example "Threat" { kind: "uaf.threat"; }
}

view picture "Threat" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Asset (`uaf.asset`)

![The Asset symbol](assets/kinds/uaf-asset.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Asset — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Asset (uaf.asset) on its own, drawn by the default graph view.
data demo {
    object example "Asset" { kind: "uaf.asset"; }
}

view picture "Asset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Standard (`uaf.standard`)

![The Standard symbol](assets/kinds/uaf-standard.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Standard — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Standard (uaf.standard) on its own, drawn by the default graph view.
data demo {
    object example "Standard" { kind: "uaf.standard"; }
}

view picture "Standard" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Standard collection (`uaf.standardcollection`)

![The Standard collection symbol](assets/kinds/uaf-standardcollection.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Standard collection — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Standard collection (uaf.standardcollection) on its own, drawn by the default graph view.
data demo {
    object example "Standard collection" { kind: "uaf.standardcollection"; }
}

view picture "Standard collection" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Protocol (`uaf.protocol`)

![The Protocol symbol](assets/kinds/uaf-protocol.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Protocol — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Protocol (uaf.protocol) on its own, drawn by the default graph view.
data demo {
    object example "Protocol" { kind: "uaf.protocol"; }
}

view picture "Protocol" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Actual organization (`uaf.actualorganization`)

![The Actual organization symbol](assets/kinds/uaf-actualorganization.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Actual organization — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Actual organization (uaf.actualorganization) on its own, drawn by the default graph view.
data demo {
    object example "Actual organization" { kind: "uaf.actualorganization"; }
}

view picture "Actual organization" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Actual person (`uaf.actualperson`)

![The Actual person symbol](assets/kinds/uaf-actualperson.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Actual person — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Actual person (uaf.actualperson) on its own, drawn by the default graph view.
data demo {
    object example "Actual person" { kind: "uaf.actualperson"; }
}

view picture "Actual person" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Organizational unit (`epk.orgunit`)

![The Organizational unit symbol](assets/kinds/epk-orgunit.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Organizational unit — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Organizational unit (epk.orgunit) on its own, drawn by the default graph view.
data demo {
    object example "Organizational unit" { kind: "epk.orgunit"; }
}

view picture "Organizational unit" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Role (`epk.role`)

![The Role symbol](assets/kinds/epk-role.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Role — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees).

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Role (epk.role) on its own, drawn by the default graph view.
data demo {
    object example "Role" { kind: "epk.role"; }
}

view picture "Role" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Customer / supplier (`vsm.customer`)

![The Customer / supplier symbol](assets/kinds/vsm-customer.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Customer / supplier — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Customer / supplier (vsm.customer) on its own, drawn by the default graph view.
data demo {
    object example "Customer / supplier" { kind: "vsm.customer"; }
}

view picture "Customer / supplier" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Production control (`vsm.control`)

![The Production control symbol](assets/kinds/vsm-control.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Production control — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Production control (vsm.control) on its own, drawn by the default graph view.
data demo {
    object example "Production control" { kind: "vsm.control"; }
}

view picture "Production control" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Operator (`vsm.operator`)

![The Operator symbol](assets/kinds/vsm-operator.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Operator — a governance kind..

**Where it shows up.** diagram pages: [Matrices](Diagrams-Matrices), [Architecture](Diagrams-Architecture), [Trees](Diagrams-Trees); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `owner`, `classification`, `contract`, `quality`, `scope`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Operator (vsm.operator) on its own, drawn by the default graph view.
data demo {
    object example "Operator" { kind: "vsm.operator"; }
}

view picture "Operator" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

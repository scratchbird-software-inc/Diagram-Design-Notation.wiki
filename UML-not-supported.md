# What DDN doesn't do with UML yet

DDN draws all fourteen UML 2.5.1 diagram families (see [UML diagrams](Diagrams-UML)). This page lists what is deliberately left out, and why — in plain words. The short version: **DDN is a notation engine, not a modeling tool.** It draws exactly what you declare, checks it carefully, and never invents meaning. The items below are mostly *model semantics* and *file-format* concerns, which live on the other side of that line.

If you hit a wall not listed here, that's a bug — [file it](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).

## File exchange and constraint languages

- **XMI import/export** — XMI is how big UML tools swap models. DDN's exchange format is its own plain-text `.ddn` source (diffable, reviewable, no toolchain lock-in). Writing an XMI bridge is possible but is a separate tool, not a renderer feature.
- **OCL** — the Object Constraint Language is a full expression language for model rules. DDN's guard text and constraints are labels, not evaluated OCL. An OCL parser would be an engine, not a notation.
- **The full UML type/parameter metamodel** — UML's type system (templates with typed parameters, conformance rules) is deep; DDN templates render the signature box but don't type-check it.

## Behavior and execution

- **Executable behavior** — entry/exit/do activities, transition effects, and signal names are *notation*, never run. Drawing what should happen and making it happen are different jobs; DDN stays on the drawing side.
- **Protocol verification** — sequence diagrams render in declaration order; DDN does not prove a protocol is deadlock-free or that a reply can actually arrive. That needs a simulator, which a deterministic renderer deliberately is not.
- **Timing simulation and clock/unit conversion** — timing bands plot supplied time points on the author's abstract axis; they are not a simulation and do not convert between clocks or units.
- **Trace evaluation beyond the flat lifecycle profile** — the `state.flat@1` profile can simulate event traces with typed guards. That checking doesn't extend to composite machines with pseudostates and parallel regions, where the simple rules would give wrong answers.

## Notation details deferred on purpose

- **Region-local lifelines inside `par` fragments** — today, parallel operands group messages over the shared lifelines. Lifelines that exist only inside one parallel region need a deeper model change and are deferred.
- **Inline expansion beyond one level** — an interaction overview can open a referenced interaction inside its node, one level deep. Recursive nesting is capped deliberately, the same safety cap dashboards use.
- **Interface type-pairing on assembly connectors** — the ball-and-socket join is structural notation; DDN does not type interfaces, so it cannot prove a socket matches its ball.
- **Slot constraint solving** — object-diagram slots are checked against the classifier's scalar datatypes (number, boolean). Richer types are displayed, not solved.
- **Expansion-region input/output collections** — expansion regions render with their «iterative»/«parallel» keyword; the collection typing UML attaches to them is not modeled.
- **Parameter-set boxing** — pins carry their set name beside them; the full boxing outline around a set is cosmetic and deferred.
- **Communication-path protocol annotations** — a path's name is free text; there is no registered vocabulary of network protocols to validate against.
- **Deployment specifics** — middleware-specific deployment models, artifact content descriptors, and automatic topology discovery are product features of deployment tools, not notation.

## Certification

- **Formal OMG conformance** — DDN covers the UML 2.5.1 *diagram surface* with named, tested profiles, verified end-to-end by an example per family. It does not implement the UML metamodel's semantics, so it makes no conformance certification claim. The same honesty applies to the other OMG-family profiles below.

## Where the engines live

Everything on this page is about *drawing and checking* diagrams. Back-end evaluation — running rules, scoring, simulation engines such as **KEEL**, or evaluating DMN's FEEL expression language — is not part of DDN, the viewer, or the designer, and never will be. That lives in **[ScratchRobin](https://github.com/scratchbird-software-inc/CDEadmin)**, the commercial database console and analytics package. The full diagramming suite (deeper editing, larger work) is **[ScratchWeaver](https://scratchbird.ca/weaver)** — the project that sponsors the open-source ddn family and ships a subscription suite built on ddn as its file format. This wiki covers the free, open-source ddn project only (ddn, ddn-viewer, ddn-designer).

## The bigger OMG family

UML is one letter in the OMG alphabet, and DDN already ships profiles for its neighbours: **SysML** 1.6 — all nine diagram families (see [SysML diagrams](Diagrams-SysML)); **BPMN**-style process maps; and **CMMN**-style case models. The goal is to keep widening that coverage with the same rule everywhere: real notation, real validation, and an honest page like this one for whatever isn't there yet.

**BPMN note:** all four BPMN 2.0.2 diagram families (process, collaboration, choreography, conversation) are covered by named profiles — see [BPMN diagrams](Diagrams-BPMN). The BPMN exclusions are the same shape as UML's: no BPMN XML/DI interchange, no process execution, no OMG certification. **UAF note:** the full UAF 1.2 domain grid ships as twelve profiles — see [UAF diagrams](Diagrams-UAF); excluded are UAF XMI interchange, architecture analysis/execution, and OMG certification. **SoaML note:** the full SoaML 1.0.1 service-architecture notation ships too — see [SoaML diagrams](Diagrams-SoaML); excluded are SoaML XMI interchange, service execution, and OMG certification. **SysML note:** all nine SysML 1.6 diagram families ship — requirements, BDD, IBD, parametric, package, use case, activity, sequence, state machine; excluded are SysML XMI interchange, SysML 2.0, constraint/flow evaluation, and OMG certification. **CMMN note:** the full CMMN 1.1 case-diagram notation ships too — see [CMMN case diagrams](Diagrams-CMMN); excluded are CMMN XML interchange, case execution, and OMG certification. **42010 note:** an informative ISO/IEC/IEEE 42010 alignment annex ships (spec chapter 48) — see [Architecture descriptions](Guide-Architecture-descriptions); excluded are formal 42010 conformance certification, architecture-description interchange formats, and evaluation methods.

## More like this

- [UML diagrams — all fourteen families](Diagrams-UML) · [Sequence & timing](Diagrams-Sequence) · [State machines](Diagrams-States) · [Architecture](Diagrams-Architecture)

# UAF architecture diagrams

UAF (Unified Architecture Framework) is the OMG standard for describing *enterprise architectures* — how an organization's goals, people, systems, services and projects fit together. It splits the world into twelve **domains**, and DDN ships a profile for every one of them, with the UAF vocabulary and its stereotyped relation labels.

![A UAF strategic view rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uaf-strategic-1.svg)

The examples open live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or browse them in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## The twelve domains

- **Strategic** — «Capability» (drawn as a tag), «EnterpriseGoal», «EnterpriseVision», «StrategicPhase», wired with «capabilityDependency», «supports» and «mapsTo». This is the why.
- **Operational** — «OperationalPerformer», «OperationalNode», «OperationalActivity» and «OperationalExchange»: who does what in daily work, with «performs».
- **Services** — «ServiceSpecification», «ServiceFunction», «ServicePolicy», building on the [SoaML machinery](Diagrams-SoaML), with «exhibits» and «compliesWith».
- **Systems** — «System», «SystemFunction», «Implementer»: the systems that realize the operations.
- **Personnel** — «Person», «Organization», «Post», «Responsibility», with «assignedTo» and «owns».
- **Resources** — «ResourcePerformer», «Resource», «ResourceFunction», «Technology»: the physical and technical means.
- **Security** — «SecurityElement», «SecurityControl», «Threat», «Asset», with «mitigates» from control to threat.
- **Projects** — «Project», «ProjectMilestone», «WorkPackage», with «milestoneDependency». Roadmaps draw on the timeline view.
- **Standards** — «Standard», «StandardCollection», «Protocol», with «compliesWith» and «forecast». Forecasts also draw as tables.
- **Actual Resources** — «ActualResource», «ActualOrganization», «ActualPerson»: the as-built world.
- **Dictionary** — «DictionaryEntry»: every term your architecture uses, defined once.
- **Summary & Overview** — «ArchitectureDescription», «Viewpoint», «ModelReference», plus OV-1-style high-level pictograms framed with ordinary view frames.

## The rules

The vocabulary is enforced: capability dependencies run between capabilities, exhibits run from performers to capabilities, mitigation runs from controls to threats, milestone dependencies run between milestones. Wrong endpoints are clear errors, not silent pictures. Deeper architecture *analysis* (coverage questions, gap analysis) is out of scope — that's evaluation territory, the same boundary the [exclusions page](UML-not-supported) describes.

## What UAF doesn't do here

Cross-domain traceability works across files, the way UAF intends: an [architecture container](Guide-Cross-file-addressing) groups the per-domain files into one described architecture, and «mapsTo» relations then address elements in other files by module-qualified identity — validated, with off-page badges where a mapping leaves the current view.

UAF XMI file interchange, architecture analysis or execution, and formal OMG certification are out of scope. DDN draws and validates the notation across the full domain grid; it does not analyze the architecture.

## Elements & relations used

Every symbol is in the reference: [concept kinds](Ref-Kinds-Concept) · [interface kinds](Ref-Kinds-Interface) · [governance kinds](Ref-Kinds-Governance) · [dependency relations](Ref-Relations-Dependency) · [mapping relations](Ref-Relations-Mapping) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [SysML — all nine families](Diagrams-SysML) · [SoaML services](Diagrams-SoaML) · [UML — all fourteen families](Diagrams-UML) · [Timelines](Diagrams-Timelines)
- Describing architectures under ISO/IEC/IEEE 42010? [Architecture descriptions](Guide-Architecture-descriptions)

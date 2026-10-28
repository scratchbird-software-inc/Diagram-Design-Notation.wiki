[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# soaml.services@1

Full SoaML 1.0.1 notation: participants and agents with «Service»/«Request» port decorations (conjugated interfaces), service interfaces and contracts (collaboration glyph with provider/consumer role rows), capabilities, message types, milestones, contract-typed assembly/delegation connectors with service↔request conformance, choreography binding to UML sequence or state machine views.

graph projection SoaML service architecture / service contract

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-soaml-services-1)

## Primary palette

[`soaml.agent`](DDN-reference-roles-soaml-agent) [`soaml.capability`](DDN-reference-roles-soaml-capability) [`soaml.message`](DDN-reference-roles-soaml-message) [`soaml.milestone`](DDN-reference-roles-soaml-milestone) [`soaml.participant`](DDN-reference-roles-soaml-participant) [`soaml.servicecontract`](DDN-reference-roles-soaml-servicecontract) [`soaml.serviceinterface`](DDN-reference-roles-soaml-serviceinterface)

Additional context roles

[`uml.actor`](DDN-reference-roles-uml-actor) [`uml.artifact`](DDN-reference-roles-uml-artifact) [`uml.class`](DDN-reference-roles-uml-class) [`uml.collaboration`](DDN-reference-roles-uml-collaboration) [`uml.component`](DDN-reference-roles-uml-component) [`uml.device`](DDN-reference-roles-uml-device) [`uml.enumeration`](DDN-reference-roles-uml-enumeration) [`uml.executionenv`](DDN-reference-roles-uml-executionenv) [`uml.interface`](DDN-reference-roles-uml-interface) [`uml.metaclass`](DDN-reference-roles-uml-metaclass) [`uml.node`](DDN-reference-roles-uml-node) [`uml.package`](DDN-reference-roles-uml-package) [`uml.stereotype`](DDN-reference-roles-uml-stereotype) [`uml.subject`](DDN-reference-roles-uml-subject) [`uml.usecase`](DDN-reference-roles-uml-usecase)

## Relationship roles

[`uml.assembly`](DDN-reference-roles-relation-uml-assembly) [`uml.connector`](DDN-reference-roles-relation-uml-connector) [`uml.delegation`](DDN-reference-roles-relation-uml-delegation) [`uml.dependency`](DDN-reference-roles-relation-uml-dependency) [`uml.generalization`](DDN-reference-roles-relation-uml-generalization) [`uml.provided`](DDN-reference-roles-relation-uml-provided) [`uml.realization`](DDN-reference-roles-relation-uml-realization) [`uml.required`](DDN-reference-roles-relation-uml-required)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `uml.assembly` | soaml.agent, soaml.participant, soaml.serviceinterface, uml.component | soaml.agent, soaml.participant, soaml.serviceinterface, uml.component | Not allowed |
| `uml.connector` | soaml.agent, soaml.participant, soaml.serviceinterface, uml.class, uml.component | soaml.agent, soaml.participant, soaml.serviceinterface, uml.class, uml.component | Not allowed |
| `uml.delegation` | soaml.agent, soaml.participant, soaml.serviceinterface, uml.component | soaml.agent, soaml.participant, soaml.serviceinterface, uml.component | Allowed |
| `uml.dependency` | soaml.agent, soaml.capability, soaml.message, soaml.milestone, soaml.participant, soaml.servicecontract, soaml.serviceinterface, uml.class, uml.component, uml.interface, uml.package | soaml.agent, soaml.capability, soaml.message, soaml.milestone, soaml.participant, soaml.servicecontract, soaml.serviceinterface, uml.class, uml.component, uml.interface, uml.package | Not allowed |
| `uml.generalization` | uml.actor, uml.class, uml.interface, uml.usecase | uml.actor, uml.class, uml.interface, uml.usecase | Not allowed |
| `uml.provided` | soaml.agent, soaml.participant, soaml.servicecontract, soaml.serviceinterface, uml.class, uml.component | soaml.capability, soaml.serviceinterface, uml.interface | Not allowed |
| `uml.realization` | soaml.agent, soaml.capability, soaml.participant, soaml.servicecontract, soaml.serviceinterface, uml.class, uml.component | soaml.capability, soaml.serviceinterface, uml.interface | Not allowed |
| `uml.required` | soaml.agent, soaml.participant, soaml.servicecontract, soaml.serviceinterface, uml.class, uml.component | soaml.capability, soaml.serviceinterface, uml.interface | Not allowed |

## Profile verification

- Participant/agent service and request ports have declared interface types. Pairing defaults to same type.

- Explicit compatibility modes are same, specialization, realization and operation-coverage; apply the chosen bounded check without claiming behavioral substitutability.

- Service contract provider/consumer rows preserve roles. Choreography references resolve to supported sequence/state-machine views.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "soaml.services@1",
  "compatibility.mode": "same"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create participant/interface/contract; add service/request ports; connect channel with compatibility mode; bind choreography view.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- SoaML XMI interchange

- service execution/runtime semantics

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/soaml-services-1.html). Current contract: `ddn-next-1`, utility API 1.0.

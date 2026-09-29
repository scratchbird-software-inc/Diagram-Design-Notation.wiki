# SoaML service architectures

SoaML (Service-oriented architecture Modeling Language) is the OMG standard for drawing *services*: who offers them, who consumes them, what the rules of engagement are. DDN ships the full SoaML 1.0.1 notation through the `soaml.services@1` profile — and because SoaML is built on UML composite structure, it reuses the same ports, connectors and choreography views you may already know from the [UML pages](Diagrams-UML).

![A SoaML service architecture rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/soaml-services-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Participant** — a plain «participant» box: a system or organization that offers or uses services. An **agent** (stick figure) is the organizational kind, like a retail group.
- **Service interface** — the «ServiceInterface» box listing operations, with its port on the border. A filled square port means «Service» (offered), a hollow square means «Request» (consumed). A `~` marks a *conjugated* interface — the same operations with the direction flipped.
- **Service contract** — the dashed ellipse: the agreement between provider and consumer, with role rows (`provider: Billing`, `consumer: Shop`) inside.
- **Capability** — the rounded box: what the service enables.
- **Message type** — the document shape: the data that flows. **Milestone** — the rounded marker: choreography progress points.

## The rules that get checked

- A connector joins a «Service» port to a «Request» port — never service-to-service or request-to-request — and both ports must name the same interface type. Break that and you get a clear error, not a silent picture. When the standard's looser compatibility modes apply, the connector declares one with `x_compatibility`: **specialization** (the service interface generalizes the request one — the generalization must exist in the model), **realization** (the realization relation must exist), or **operation-coverage** (every operation of the request interface must be provided by the service one). The default stays the strict same-type rule.
- The service contract can *bind its choreography*: point it at a UML sequence diagram or a state machine view that spells out the message order. The binding is checked — the view has to exist and be one of those two kinds.
- Everything else is ordinary UML wiring: assembly connectors (ball and socket), delegation, dependencies.

## What SoaML doesn't do here

SoaML XMI file interchange, running or executing services, and formal OMG certification are out of scope — the same boundary the [UML exclusions page](UML-not-supported) explains. DDN draws and validates the notation; it does not invoke services.

## Elements & relations used

Every symbol is in the reference: [interface kinds](Ref-Kinds-Interface) · [concept kinds](Ref-Kinds-Concept) · [data kinds](Ref-Kinds-Data) · [structural relations](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [UML — all fourteen families](Diagrams-UML) · [SysML — all nine families](Diagrams-SysML) · [Architecture](Diagrams-Architecture) · [Sequence & timing](Diagrams-Sequence)

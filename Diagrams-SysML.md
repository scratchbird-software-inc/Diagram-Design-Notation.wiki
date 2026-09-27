# SysML diagrams

SysML (Systems Modeling Language) is the OMG standard for *systems* — things made of hardware, software and people, like a pump station or a car. It reuses a lot of UML and adds what engineers need: requirements, blocks with ports, parametric equations, and allocations. DDN ships the full SysML 1.6 notation through nine profiles.

![A SysML requirements diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/sysml-requirements-1.svg)

The examples open live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or browse them in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## The four structural diagrams

- **Requirements diagram** (`sysml.requirements@1`) — requirements are boxes with an id and a text compartment («requirement» R-1, and so on). Test cases («testCase») *verify* requirements, blocks *satisfy* them, and requirements *derive* from, *refine*, *trace*, *copy* or *master* each other — each dependency draws dashed with its «keyword» on the line. Containment uses a filled diamond, and «allocate» maps anything to anything. [Try it](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/84-sysml-requirements.ddn&mode=explore)
- **Block definition diagram** (`sysml.bdd@2`) — blocks draw with a «block» keyword and named compartments: values (with units like `capacity: L/min`), parts, references, operations, constraints. Value types («valueType»), interface blocks («interfaceBlock») and flow specifications («flowSpecification») join them, with composition (filled diamond) and generalization (hollow triangle) between blocks. [Try it](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/85-sysml-blocks.ddn&mode=explore)
- **Internal block diagram** (`sysml.ibd@2`) — ports on block borders now say what they are: a filled square is a *full* port, a hollow square a *proxy* port, a `~` marks a *conjugated* port, `[1..2]` is the multiplicity, and tiny sub-squares are *nested ports*. Item flows run between ports. [Try it](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/85-sysml-blocks.ddn&mode=explore)
- **Parametric diagram** (`sysml.parametric@2`) — constraint blocks («constraint») carry their parameters as a compartment with units, and bind to one or more endpoints — the old exactly-two rule only applies to the `@1` profile. [Try it](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/85-sysml-blocks.ddn&mode=explore)

## The package diagram

`sysml.package@1` draws packages (the folder-tab boxes) with «import», «access» and «merge» dependencies — it reuses the UML package machinery. [Try it](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/84-sysml-requirements.ddn&mode=explore)

## The four behavioral diagrams

SysML borrows UML's behavioral diagrams, so these profiles are rebadges of the finished UML machinery — same symbols, same checks, with a note in the diagnostics saying so:

- **Use case** (`sysml.usecase@1`) — actors, use cases, subject boundary frames, «include»/«extend».
- **Activity** (`sysml.activity@1`) — actions, decisions, forks and streaming pins, plus the SysML extras on edges: `{rate = 10 L/min, continuous, probability = 0.9}`.
- **Sequence** (`sysml.sequence@1`) — lifelines, message sorts, combined fragments.
- **State machine** (`sysml.statemachine@1`) — states, `trigger [guard] / effect` transitions, pseudostates.

[Try them](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/86-sysml-behavioral.ddn&mode=explore)

## Units

Value rows can carry a unit: `x_unit: { unit: "L/min" }` shows as `capacity: L/min`. Units come from a small built-in registry (about 40 SI and derived units with symbols and quantity kinds); an unknown unit or a wrong quantity kind is an error, not a guess. There is no unit arithmetic — DDN checks that the name is real, nothing more.

## What SysML doesn't do here

SysML XMI file interchange, SysML 2.0, *evaluating* constraints or flow properties, and formal OMG certification are out of scope — the same boundary the [UML exclusions page](UML-not-supported) explains. DDN draws and validates the notation; it does not simulate the system.

## Elements & relations used

Every symbol is in the reference: [interface kinds](Ref-Kinds-Interface) · [governance kinds](Ref-Kinds-Governance) · [dependency relations](Ref-Relations-Dependency) · [structural relations](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [UML — all fourteen families](Diagrams-UML) · [BPMN — all four families](Diagrams-BPMN) · [CMMN cases](Diagrams-CMMN) · [Architecture](Diagrams-Architecture)

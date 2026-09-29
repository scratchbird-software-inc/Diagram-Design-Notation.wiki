# Architecture diagrams — C4 system context and containers

## 1. What it is

A C4 diagram is a map of a software system at a chosen **zoom level**. The *system context* view shows your system as one box among people and other systems. Zoom in one notch and the *container* view shows the big moving parts inside — the web app, the database, the queue. (C4 is Simon Brown's idea: context → container → component → code, like online maps for software. The C4 model and [c4model.com](https://c4model.com) content are by Simon Brown, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).)

![A C4 system context diagram: a customer, an online shop, and a notification service](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/c4-context-1.svg)

## 2. What it's for

Architecture diagrams answer the question every newcomer, auditor, and on-call engineer asks: **"what is this thing made of, and what does it talk to?"** The context view settles scope — what's ours, what's theirs. The container view is where deployability and data ownership conversations happen: what runs where, what stores state, what could break independently. If your team can only keep one diagram current, make it the context view — it's the one that goes stale slowest and helps most.

## 3. Why this one and not another one

- **C4 vs flowchart:** a [flowchart](Diagrams-Flowcharts) is a process over time; C4 is a system at rest. "The customer checks out" is a flow; "the shop talks to the mailer" is C4.
- **C4 vs DFD:** a [DFD](Diagrams-Data-flow) tracks data; C4 tracks *responsibility and dependencies* between running things.
- **C4 vs full UML:** C4 deliberately has almost no notation rules — a handful of box types, honest labels. If you need formal component ports and interfaces, that's a UML component view ([DDN draws that too](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/25-c4-views.ddn&mode=explore) — the same file also has a `c4.component@1` view).
- Too abstract? A whiteboard box-and-arrow sketch with no legend confuses every reader differently. C4's tiny vocabulary is the fix.

## 4. Example use cases

- **New-hire day one:** the context view of your shop — who uses it, what it depends on.
- **Dependency review before an outage drill:** the container view — which parts hold state, which can be restarted ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/25-c4-views.ddn&mode=explore)).
- **Third-party audit:** "these two externals receive data; nothing else leaves."
- **Proposal for a new service:** add one box and two arrows to the context view and have the *real* argument early.

## 5. Meet the symbols

**The person.** An actor — a human role using the system (`c4.person`). Drawn with a person glyph because people are not systems; the distinction matters when you ask "what do we control?"

**The system.** A whole software thing with an owner: your shop, the notification service (`c4.system`). On the context view this is the unit of "ours vs theirs".

**The container.** Not Docker — C4's word for a *separately runnable/storable part*: the web application (`c4.container`), the database (`c4.store`), the event queue (`c4.queue`). Each gets its own glyph so a glance separates compute from storage.

**The component.** One zoom deeper: pieces inside a container (`c4.component`) — checkout, cart. Same shapes, finer grain, its own profile (`c4.component@1`).

**The relationship (labelled arrow).** `c4.rel` with an honest label: "Reads/writes orders", "Sends notifications". Vague arrows ("uses", "talks to") are the main way architecture diagrams lie — the label should say what actually crosses the line.

**The zoom discipline.** Each C4 view enforces *its own* participant set — a context view that sneaks in a container is rejected (`DDN-PF007`), because mixing zoom levels in one picture is how readers get lost. That's why the example below has a `select:` on the context view: same data, two honest zoom levels.

## 6. Make it yourself

One small shop model, drawn at both zoom levels. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply, then flip between the two views in the view picker:

```
ddn "0.5";
module "wiki.c4.shop";

// A tiny online shop at two C4 zoom levels.
data shop {
    object customer "Customer" { kind: "c4.person"; }
    object site "Online shop" { kind: "c4.system"; }
    object mailer "Notification service" { kind: "c4.system"; }
    object web "Web application" { kind: "c4.container"; }
    object db "Orders database" { kind: "c4.store"; }
    relation browses "Browses and buys" @customer -> @site { kind: "c4.rel"; }
    relation notifies "Sends notifications" @site -> @mailer { kind: "c4.rel"; }
    relation visits "Uses" @customer -> @web { kind: "c4.rel"; }
    relation orders "Reads/writes orders" @web -> @db { kind: "c4.rel"; }
}

view context "Shop / system context" {
    data: [@shop];
    select: [@shop.customer, @shop.site, @shop.mailer];
    projection { kind: graph; profile: "c4.context@1"; }
    publication { size: content; fit: none; overflow: error; }
}

view container "Shop / containers" {
    data: [@shop];
    projection { kind: graph; profile: "c4.container@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the fuller C4 example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/25-c4-views.ddn&mode=explore) (context, container, *and* component views of one shop)

**Gentle next steps:**

1. **Add a payment provider.** One `c4.system`, one labelled arrow from the shop. Which zoom level(s) should show it?
2. **Go one zoom deeper.** Add a `checkout` component and a `c4.component@1` view — check your wiring against the live example.
3. **Spot the lie.** Look at the `visits` arrow's label ("Uses"). Rewrite it to say what really crosses the line ("Places orders over HTTPS").

**Common mistakes:**

- **Mixing zoom levels.** Containers on a context view overwhelm; systems on a component view tell you nothing. Let each view answer one question — the profile enforces it for a reason.
- **Vague arrows.** "Integrates with" is a non-answer. Data, protocol, or command: pick one and write it.
- **Drawing the org chart.** Boxes are systems, not teams. Ownership is a label or a colour, not a box.
- **Set-and-forget.** A context diagram that's two re-orgs old is worse than none. Keep it next to the code (it's text — version it with the code) and fix it in the same PR that changes the architecture.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [activity & process kinds](Ref-Kinds-Activity) · [interface & messaging kinds](Ref-Kinds-Interface) · [governance & responsibility kinds](Ref-Kinds-Governance) · [namespace & catalog kinds](Ref-Kinds-Namespace) · [dependency relations](Ref-Relations-Dependency) · [control relations (what happens next)](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference).

## C4 deployment & dynamic views

The **C4 deployment diagram** (`c4.deployment@1`) draws the same 3D nodes,
devices, artifacts and communication paths as the UML deployment machinery,
in C4 clothing. The **C4 dynamic diagram** (`c4.dynamic@1`) is a numbered
message view: every message carries a sequence number (`1`, `2`, `2.1` for
replies) and the tool enforces the numbering. Any element can carry **tags**
— `x_c4tag: { tags: [ "infra", "edge" ] }` — which render as an italic
`[tag, …]` chip under the node, the C4 styling-legend form.

## Deployment diagrams (uml.deployment@1, B1-058 / RFC-122)

The `uml.deployment@1` profile covers UML 2.5.1 deployment diagrams:

- **Nodes** — `uml.node`, `uml.device` («device»), `uml.executionenv` («execution environment»), drawn as 3D boxes; nodes nest inside nodes via frames scoped to the enclosing node.
- **Artifacts** — `uml.artifact` («artifact», dog-eared document); deployed components come from the `uml.component` vocabulary.
- **Dependencies** — `uml.deploy` and `uml.manifest` (dashed «deploy»/«manifest» arrows; endpoint contracts require node-kind deploy targets and artifact manifest sources, DDN102).
- **Communication paths** — `uml.commpath`, solid links between nodes with RFC-119 multiplicity end labels (qualifiers stay association-only, `DDN-PJ164`).

Worked example: [basics/78-uml-deployment.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-78-uml-deployment.svg) ([profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-deployment-1.svg)). Out of scope: middleware-specific deployment models, artifact content descriptors, topology discovery.

## Component & composite-structure diagrams (uml.composite@1, B1-059 / RFC-123)

The `uml.composite@1` profile covers UML 2.5.1 component and composite-structure diagrams:

- **Ports** — `ports { port x { direction: in|out|inout; } }` on components/classes, drawn as boundary squares where connectors attach.
- **Assembly connectors** — `uml.assembly`, the ball-and-socket junction (socket at the requiring end, lollipop at the providing end).
- **Delegation connectors** — `uml.delegation`, dashed arrow from a boundary port inward to a part or port.
- **Plain connectors** — `uml.connector` with RFC-119 role names and multiplicity at the ends.
- **Internal parts** — fields with `x_part: { classifier, multiplicity }`, rendered as `role: Classifier [mult]` rows inside the classifier.
- **Collaboration occurrences** — `uml.collaboration`, a dashed ellipse with «collaboration» keyword and role bindings inside.

Worked example: [basics/79-uml-composite.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-79-uml-composite.svg) ([profile plate](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-composite-1.svg)). Out of scope: port protocol state machines, interface type-checking of assembly pairings.

## Package & profile diagrams (B1-061 / RFC-125)

Package dependencies — `uml.import` («import»), `uml.access` («access»), `uml.merge` («merge») — land on the structure vocabulary, with packaged-element visibility (`x_pack: { visibility }` → +/− prefixes, DDN-PJ171). The `uml.profile@1` profile covers UML profile diagrams: `uml.metaclass` / `uml.stereotype` classifiers, `uml.extension` (filled-triangle arrow) and `uml.application` («apply»). Worked example: [basics/81-uml-remainder.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg).

## More like this

- **[UML — all fourteen families](Diagrams-UML)** · [What DDN doesn't do with UML yet](UML-not-supported)

- [Architecture — deployment and isometric](Diagrams-Architecture-Advanced) · [Data flow diagrams](Diagrams-Data-flow) · [Networks](Diagrams-Networks) · [Sequence diagrams](Diagrams-Sequence)

---

Applies to DDN 0.7.x.

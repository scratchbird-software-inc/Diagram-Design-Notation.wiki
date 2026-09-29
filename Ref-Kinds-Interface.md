# Reference — Interface & messaging kinds

These kinds describe the places where systems *talk*: APIs, endpoints, topics, queues, messages, webhooks. An interface kind is a promise about shape and behaviour, not a running server — deployment is drawn separately with the deployment kinds. Use these for integration diagrams and event-driven designs.

This page lists every **Interface** element kind in DDN — 39 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Architecture](Diagrams-Architecture) · [Data flow](Diagrams-Data-flow) · [Sequence](Diagrams-Sequence). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Data API / interface (`api`)](#data-api-/-interface-api)
- [Endpoint / port definition (`endpoint`)](#endpoint-/-port-definition-endpoint)
- [Topic / retained event channel (`topic`)](#topic-/-retained-event-channel-topic)
- [Queue (`queue`)](#queue-queue)
- [Message / event schema (`message`)](#message-/-event-schema-message)
- [Command schema (`command`)](#command-schema-command)
- [Consumer group (`consumer_group`)](#consumer-group-consumer_group)
- [Subscription (`subscription`)](#subscription-subscription)
- [Schema registry (`schema_registry`)](#schema-registry-schema_registry)
- [Connector definition (`connector`)](#connector-definition-connector)
- [Webhook definition (`webhook`)](#webhook-definition-webhook)
- [Federation / query interface (`federation`)](#federation-/-query-interface-federation)
- [Queue/topic (`c4.queue`)](#queue/topic-c4queue)
- [Block (`sysml.block`)](#block-sysmlblock)
- [Application component (`archi.application_component`)](#application-component-archiapplication_component)
- [Application service (`archi.application_service`)](#application-service-archiapplication_service)
- [Wireframe frame (`ui.frame`)](#wireframe-frame-uiframe)
- [Wireframe label (`ui.label`)](#wireframe-label-uilabel)
- [Wireframe input (`ui.input`)](#wireframe-input-uiinput)
- [Wireframe button (`ui.button`)](#wireframe-button-uibutton)
- [Wireframe image placeholder (`ui.image`)](#wireframe-image-placeholder-uiimage)
- [Wireframe checkbox (`ui.checkbox`)](#wireframe-checkbox-uicheckbox)
- [Wireframe list (`ui.list`)](#wireframe-list-uilist)
- [Value type (`sysml.valuetype`)](#value-type-sysmlvaluetype)
- [Interface block (`sysml.interfaceblock`)](#interface-block-sysmlinterfaceblock)
- [Participant (`soaml.participant`)](#participant-soamlparticipant)
- [Agent (`soaml.agent`)](#agent-soamlagent)
- [Service interface (`soaml.serviceinterface`)](#service-interface-soamlserviceinterface)
- [Operational performer (`uaf.opperformer`)](#operational-performer-uafopperformer)
- [Operational node (`uaf.opnode`)](#operational-node-uafopnode)
- [Service specification (`uaf.servicespec`)](#service-specification-uafservicespec)
- [System (`uaf.system`)](#system-uafsystem)
- [Implementer (`uaf.implementer`)](#implementer-uafimplementer)
- [Resource performer (`uaf.resourceperformer`)](#resource-performer-uafresourceperformer)
- [Resource (`uaf.resource`)](#resource-uafresource)
- [Technology (`uaf.technology`)](#technology-uaftechnology)
- [Actual resource (`uaf.actualresource`)](#actual-resource-uafactualresource)
- [Block (`sdl.block`)](#block-sdlblock)
- [Agent (`sdl.agent`)](#agent-sdlagent)

---

### Data API / interface (`api`)

![The Data API / interface symbol](assets/kinds/api.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A declared interaction surface independent of its deployment endpoint.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data API / interface (api) on its own, drawn by the default graph view.
data demo {
    object example "Data API / interface" { kind: api; }
}

view picture "Data API / interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Endpoint / port definition (`endpoint`)

![The Endpoint / port definition symbol](assets/kinds/endpoint.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named addressable or conceptual input, output or query interaction point.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Endpoint / port definition (endpoint) on its own, drawn by the default graph view.
data demo {
    object example "Endpoint / port definition" { kind: endpoint; }
}

view picture "Endpoint / port definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Topic / retained event channel (`topic`)

![The Topic / retained event channel symbol](assets/kinds/topic.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named event channel with partitioning, retention and access metadata.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Topic / retained event channel (topic) on its own, drawn by the default graph view.
data demo {
    object example "Topic / retained event channel" { kind: topic; }
}

view picture "Topic / retained event channel" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Queue (`queue`)

![The Queue symbol](assets/kinds/queue.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A delivery channel with explicit competing or fan-out consumption semantics.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Queue (queue) on its own, drawn by the default graph view.
data demo {
    object example "Queue" { kind: queue; }
}

view picture "Queue" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Message / event schema (`message`)

![The Message / event schema symbol](assets/kinds/message.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A contract for message shape, identity and compatibility.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Message / event schema (message) on its own, drawn by the default graph view.
data demo {
    object example "Message / event schema" { kind: message; }
}

view picture "Message / event schema" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Command schema (`command`)

![The Command schema symbol](assets/kinds/command.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A request to perform an action; distinguish it from a reported event.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Command schema (command) on its own, drawn by the default graph view.
data demo {
    object example "Command schema" { kind: command; }
}

view picture "Command schema" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Consumer group (`consumer_group`)

![The Consumer group symbol](assets/kinds/consumer_group.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A named consumption coordination scope and assignment policy.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Consumer group (consumer_group) on its own, drawn by the default graph view.
data demo {
    object example "Consumer group" { kind: consumer_group; }
}

view picture "Consumer group" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Subscription (`subscription`)

![The Subscription symbol](assets/kinds/subscription.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A consumer's declared interest, filter and delivery configuration.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Subscription (subscription) on its own, drawn by the default graph view.
data demo {
    object example "Subscription" { kind: subscription; }
}

view picture "Subscription" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Schema registry (`schema_registry`)

![The Schema registry symbol](assets/kinds/schema_registry.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A registry of schema definitions, versions and compatibility policies.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Schema registry (schema_registry) on its own, drawn by the default graph view.
data demo {
    object example "Schema registry" { kind: schema_registry; }
}

view picture "Schema registry" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Connector definition (`connector`)

![The Connector definition symbol](assets/kinds/connector.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A defined adapter between systems, not an implied delivery guarantee.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Connector definition (connector) on its own, drawn by the default graph view.
data demo {
    object example "Connector definition" { kind: connector; }
}

view picture "Connector definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Webhook definition (`webhook`)

![The Webhook definition symbol](assets/kinds/webhook.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An event-triggered interaction definition with retry and verification policy.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Webhook definition (webhook) on its own, drawn by the default graph view.
data demo {
    object example "Webhook definition" { kind: webhook; }
}

view picture "Webhook definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Federation / query interface (`federation`)

![The Federation / query interface symbol](assets/kinds/federation.svg)

**What it looks like.** Drawn as a titled card in the Interface family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An interface that queries across sources without automatically copying them.

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Federation / query interface (federation) on its own, drawn by the default graph view.
data demo {
    object example "Federation / query interface" { kind: federation; }
}

view picture "Federation / query interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Queue/topic (`c4.queue`)

![The Queue/topic symbol](assets/kinds/c4-queue.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Queue/topic — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `c4.context@1`, `c4.container@1`, `c4.component@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Queue/topic (c4.queue) on its own, drawn by the default graph view.
data demo {
    object example "Queue/topic" { kind: "c4.queue"; }
}

view picture "Queue/topic" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Block (`sysml.block`)

![The Block symbol](assets/kinds/sysml-block.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Block — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `sysml.bdd@1`, `sysml.ibd@1`, `sysml.parametric@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Block (sysml.block) on its own, drawn by the default graph view.
data demo {
    object example "Block" { kind: "sysml.block"; }
}

view picture "Block" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Application component (`archi.application_component`)

![The Application component symbol](assets/kinds/archi-application_component.svg)

**What it looks like.** Drawn as a rectangle with the component “plug” tabs. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Application component — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Application component (archi.application_component) on its own, drawn by the default graph view.
data demo {
    object example "Application component" { kind: "archi.application_component"; }
}

view picture "Application component" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Application service (`archi.application_service`)

![The Application service symbol](assets/kinds/archi-application_service.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Application service — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Application service (archi.application_service) on its own, drawn by the default graph view.
data demo {
    object example "Application service" { kind: "archi.application_service"; }
}

view picture "Application service" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe frame (`ui.frame`)

![The Wireframe frame symbol](assets/kinds/ui-frame.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe frame — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe frame (ui.frame) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe frame" { kind: "ui.frame"; }
}

view picture "Wireframe frame" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe label (`ui.label`)

![The Wireframe label symbol](assets/kinds/ui-label.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe label — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe label (ui.label) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe label" { kind: "ui.label"; }
}

view picture "Wireframe label" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe input (`ui.input`)

![The Wireframe input symbol](assets/kinds/ui-input.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe input — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe input (ui.input) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe input" { kind: "ui.input"; }
}

view picture "Wireframe input" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe button (`ui.button`)

![The Wireframe button symbol](assets/kinds/ui-button.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe button — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe button (ui.button) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe button" { kind: "ui.button"; }
}

view picture "Wireframe button" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe image placeholder (`ui.image`)

![The Wireframe image placeholder symbol](assets/kinds/ui-image.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe image placeholder — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe image placeholder (ui.image) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe image placeholder" { kind: "ui.image"; }
}

view picture "Wireframe image placeholder" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe checkbox (`ui.checkbox`)

![The Wireframe checkbox symbol](assets/kinds/ui-checkbox.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe checkbox — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe checkbox (ui.checkbox) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe checkbox" { kind: "ui.checkbox"; }
}

view picture "Wireframe checkbox" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Wireframe list (`ui.list`)

![The Wireframe list symbol](assets/kinds/ui-list.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Wireframe list — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence).

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Wireframe list (ui.list) on its own, drawn by the default graph view.
data demo {
    object example "Wireframe list" { kind: "ui.list"; }
}

view picture "Wireframe list" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Value type (`sysml.valuetype`)

![The Value type symbol](assets/kinds/sysml-valuetype.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Value type — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `sysml.bdd@1`, `sysml.ibd@1`, `sysml.parametric@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Value type (sysml.valuetype) on its own, drawn by the default graph view.
data demo {
    object example "Value type" { kind: "sysml.valuetype"; }
}

view picture "Value type" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Interface block (`sysml.interfaceblock`)

![The Interface block symbol](assets/kinds/sysml-interfaceblock.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Interface block — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `sysml.bdd@1`, `sysml.ibd@1`, `sysml.parametric@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Interface block (sysml.interfaceblock) on its own, drawn by the default graph view.
data demo {
    object example "Interface block" { kind: "sysml.interfaceblock"; }
}

view picture "Interface block" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Participant (`soaml.participant`)

![The Participant symbol](assets/kinds/soaml-participant.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Participant — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Participant (soaml.participant) on its own, drawn by the default graph view.
data demo {
    object example "Participant" { kind: "soaml.participant"; }
}

view picture "Participant" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Agent (`soaml.agent`)

![The Agent symbol](assets/kinds/soaml-agent.svg)

**What it looks like.** Drawn as a stick figure. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Agent — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Agent (soaml.agent) on its own, drawn by the default graph view.
data demo {
    object example "Agent" { kind: "soaml.agent"; }
}

view picture "Agent" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Service interface (`soaml.serviceinterface`)

![The Service interface symbol](assets/kinds/soaml-serviceinterface.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Service interface — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `soaml.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Service interface (soaml.serviceinterface) on its own, drawn by the default graph view.
data demo {
    object example "Service interface" { kind: "soaml.serviceinterface"; }
}

view picture "Service interface" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Operational performer (`uaf.opperformer`)

![The Operational performer symbol](assets/kinds/uaf-opperformer.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Operational performer — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Operational performer (uaf.opperformer) on its own, drawn by the default graph view.
data demo {
    object example "Operational performer" { kind: "uaf.opperformer"; }
}

view picture "Operational performer" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Operational node (`uaf.opnode`)

![The Operational node symbol](assets/kinds/uaf-opnode.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Operational node — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Operational node (uaf.opnode) on its own, drawn by the default graph view.
data demo {
    object example "Operational node" { kind: "uaf.opnode"; }
}

view picture "Operational node" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Service specification (`uaf.servicespec`)

![The Service specification symbol](assets/kinds/uaf-servicespec.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Service specification — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Service specification (uaf.servicespec) on its own, drawn by the default graph view.
data demo {
    object example "Service specification" { kind: "uaf.servicespec"; }
}

view picture "Service specification" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### System (`uaf.system`)

![The System symbol](assets/kinds/uaf-system.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** System — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One System (uaf.system) on its own, drawn by the default graph view.
data demo {
    object example "System" { kind: "uaf.system"; }
}

view picture "System" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Implementer (`uaf.implementer`)

![The Implementer symbol](assets/kinds/uaf-implementer.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Implementer — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Implementer (uaf.implementer) on its own, drawn by the default graph view.
data demo {
    object example "Implementer" { kind: "uaf.implementer"; }
}

view picture "Implementer" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Resource performer (`uaf.resourceperformer`)

![The Resource performer symbol](assets/kinds/uaf-resourceperformer.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Resource performer — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Resource performer (uaf.resourceperformer) on its own, drawn by the default graph view.
data demo {
    object example "Resource performer" { kind: "uaf.resourceperformer"; }
}

view picture "Resource performer" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Resource (`uaf.resource`)

![The Resource symbol](assets/kinds/uaf-resource.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Resource — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Resource (uaf.resource) on its own, drawn by the default graph view.
data demo {
    object example "Resource" { kind: "uaf.resource"; }
}

view picture "Resource" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Technology (`uaf.technology`)

![The Technology symbol](assets/kinds/uaf-technology.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Technology — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Technology (uaf.technology) on its own, drawn by the default graph view.
data demo {
    object example "Technology" { kind: "uaf.technology"; }
}

view picture "Technology" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Actual resource (`uaf.actualresource`)

![The Actual resource symbol](assets/kinds/uaf-actualresource.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Actual resource — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Actual resource (uaf.actualresource) on its own, drawn by the default graph view.
data demo {
    object example "Actual resource" { kind: "uaf.actualresource"; }
}

view picture "Actual resource" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Block (`sdl.block`)

![The Block symbol](assets/kinds/sdl-block.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Block — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Block (sdl.block) on its own, drawn by the default graph view.
data demo {
    object example "Block" { kind: "sdl.block"; }
}

view picture "Block" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Agent (`sdl.agent`)

![The Agent symbol](assets/kinds/sdl-agent.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Agent — a interface kind..

**Where it shows up.** diagram pages: [Architecture](Diagrams-Architecture), [Data flow](Diagrams-Data-flow), [Sequence](Diagrams-Sequence); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `dialect` (payload format), `parameters`, `payload` shape, `description`, `maturity` and a stable `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Agent (sdl.agent) on its own, drawn by the default graph view.
data demo {
    object example "Agent" { kind: "sdl.agent"; }
}

view picture "Agent" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

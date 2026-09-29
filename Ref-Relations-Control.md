# Reference — Control & orchestration relations

Control relations say *what happens next*: triggers, schedules, precedes, retries, cancels. These are the arrows of flowcharts, state machines and job orchestration. They move *control*, not data — an order to start, a signal that something finished.

This page lists every **Control** relation in DDN — 24 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Control relations end in a **filled arrow** (forward control). Flowchart branches off a decision must be labelled — that’s a profile rule (`flow.basic@1`, error DDN-PF009), because an unlabelled exit is where processes go to be misunderstood.

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [triggers (`trigger`)](#triggers-trigger)
- [schedules (`schedule`)](#schedules-schedule)
- [invokes execution (`invoke`)](#invokes-execution-invoke)
- [must precede (`precede`)](#must-precede-precede)
- [gates execution of (`gate`)](#gates-execution-of-gate)
- [retries (`retry`)](#retries-retry)
- [acknowledges (`ack`)](#acknowledges-ack)
- [cancels (`cancel`)](#cancels-cancel)
- [activates failover to (`failover`)](#activates-failover-to-failover)
- [Control passes to (`flow.next`)](#control-passes-to-flownext)
- [Must finish before (`analysis.precedes`)](#must-finish-before-analysisprecedes)
- [Sentry on-part (`cmmn.sentryref`)](#sentry-on-part-cmmnsentryref)
- [Event transition (`state.transition`)](#event-transition-statetransition)
- [Continues at (`flow.continues`)](#continues-at-flowcontinues)
- [Control passes to (`epk.next`)](#control-passes-to-epknext)
- [Message (`uml.message`)](#message-umlmessage)
- [Activity edge (`uml.flow`)](#activity-edge-umlflow)
- [Message flow (`bpmn.messageflow`)](#message-flow-bpmnmessageflow)
- [has input (`tree.input`)](#has-input-treeinput)
- [Information requirement (`dmn.inforeq`)](#information-requirement-dmninforeq)
- [Knowledge requirement (`dmn.knowledgereq`)](#knowledge-requirement-dmnknowledgereq)
- [Authority requirement (`dmn.authorityreq`)](#authority-requirement-dmnauthorityreq)
- [Links process (`epk.links`)](#links-process-epklinks)
- [Channel (`sdl.channel`)](#channel-sdlchannel)

---

### triggers (`trigger`)

![What the “triggers” line looks like](assets/relations/trigger.svg)

**What it means.** Source event, activity or condition to activated activity. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// triggers (trigger) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "triggers" @from_side -> @to_side {
        kind: trigger;
    }
}

view picture "triggers" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### schedules (`schedule`)

![What the “schedules” line looks like](assets/relations/schedule.svg)

**What it means.** Schedule definition to activity or job. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// schedules (schedule) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "schedules" @from_side -> @to_side {
        kind: schedule;
    }
}

view picture "schedules" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### invokes execution (`invoke`)

![What the “invokes execution” line looks like](assets/relations/invoke.svg)

**What it means.** Calling activity to invoked activity; request payload may be a separate flow. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// invokes execution (invoke) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "invokes execution" @from_side -> @to_side {
        kind: invoke;
    }
}

view picture "invokes execution" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### must precede (`precede`)

![What the “must precede” line looks like](assets/relations/precede.svg)

**What it means.** Earlier activity to later activity in an ordering constraint. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// must precede (precede) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "must precede" @from_side -> @to_side {
        kind: precede;
    }
}

view picture "must precede" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### gates execution of (`gate`)

![What the “gates execution of” line looks like](assets/relations/gate.svg)

**What it means.** Condition or approval to the controlled activity. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// gates execution of (gate) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "gates execution of" @from_side -> @to_side {
        kind: gate;
    }
}

view picture "gates execution of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### retries (`retry`)

![What the “retries” line looks like](assets/relations/retry.svg)

**What it means.** Failure handling or schedule to the retried activity. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// retries (retry) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "retries" @from_side -> @to_side {
        kind: retry;
    }
}

view picture "retries" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### acknowledges (`ack`)

![What the “acknowledges” line looks like](assets/relations/ack.svg)

**What it means.** Receiving activity to the sender or coordinator acknowledged. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// acknowledges (ack) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "acknowledges" @from_side -> @to_side {
        kind: ack;
    }
}

view picture "acknowledges" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### cancels (`cancel`)

![What the “cancels” line looks like](assets/relations/cancel.svg)

**What it means.** Cancellation source to controlled execution. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// cancels (cancel) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "cancels" @from_side -> @to_side {
        kind: cancel;
    }
}

view picture "cancels" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### activates failover to (`failover`)

![What the “activates failover to” line looks like](assets/relations/failover.svg)

**What it means.** Controller or failure condition to the replacement execution/service activation. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// activates failover to (failover) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "activates failover to" @from_side -> @to_side {
        kind: failover;
    }
}

view picture "activates failover to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Control passes to (`flow.next`)

![What the “Control passes to” line looks like](assets/relations/flow-next.svg)

**What it means.** Control passes to. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Control passes to (flow.next) between two elements.
data demo {
    object from_side "From" { kind: "flow.start"; }
    object to_side "To" { kind: "flow.start"; }
    relation shows "Control passes to" @from_side -> @to_side {
        kind: "flow.next";
    }
}

view picture "Control passes to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Must finish before (`analysis.precedes`)

![What the “Must finish before” line looks like](assets/relations/analysis-precedes.svg)

**What it means.** Must finish before. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Must finish before (analysis.precedes) between two elements.
data demo {
    object from_side "From" { kind: "analysis.task"; }
    object to_side "To" { kind: "analysis.task"; }
    relation shows "Must finish before" @from_side -> @to_side {
        kind: "analysis.precedes";
    }
}

view picture "Must finish before" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Sentry on-part (`cmmn.sentryref`)

![What the “Sentry on-part” line looks like](assets/relations/cmmn-sentryref.svg)

**What it means.** Triggers. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Sentry on-part (cmmn.sentryref) between two elements.
data demo {
    object from_side "From" { kind: "cmmn.timerevent"; }
    object to_side "To" { kind: "cmmn.sentry"; }
    relation shows "Sentry on-part" @from_side -> @to_side {
        kind: "cmmn.sentryref";
    }
}

view picture "Sentry on-part" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Event transition (`state.transition`)

![What the “Event transition” line looks like](assets/relations/state-transition.svg)

**What it means.** Event transition. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Event transition (state.transition) between two elements.
data demo {
    object from_side "From" { kind: "state.initial"; }
    object to_side "To" { kind: "state.state"; }
    relation shows "Event transition" @from_side -> @to_side {
        kind: "state.transition";
    }
}

view picture "Event transition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Continues at (`flow.continues`)

![What the “Continues at” line looks like](assets/relations/flow-continues.svg)

**What it means.** Continues at. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Continues at (flow.continues) between two elements.
data demo {
    object from_side "From" { kind: "flow.offpage"; }
    object to_side "To" { kind: "flow.offpage"; }
    relation shows "Continues at" @from_side -> @to_side {
        kind: "flow.continues";
    }
}

view picture "Continues at" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Control passes to (`epk.next`)

![What the “Control passes to” line looks like](assets/relations/epk-next.svg)

**What it means.** Control passes to. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Control passes to (epk.next) between two elements.
data demo {
    object from_side "From" { kind: "epk.event"; }
    object to_side "To" { kind: "epk.event"; }
    relation shows "Control passes to" @from_side -> @to_side {
        kind: "epk.next";
    }
}

view picture "Control passes to" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Message (`uml.message`)

![What the “Message” line looks like](assets/relations/uml-message.svg)

**What it means.** Message. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Message (uml.message) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "Message" @from_side -> @to_side {
        kind: "uml.message";
    }
}

view picture "Message" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Activity edge (`uml.flow`)

![What the “Activity edge” line looks like](assets/relations/uml-flow.svg)

**What it means.** Activity edge. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Activity edge (uml.flow) between two elements.
data demo {
    object from_side "From" { kind: "flow.start"; }
    object to_side "To" { kind: "flow.start"; }
    relation shows "Activity edge" @from_side -> @to_side {
        kind: "uml.flow";
    }
}

view picture "Activity edge" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Message flow (`bpmn.messageflow`)

![What the “Message flow” line looks like](assets/relations/bpmn-messageflow.svg)

**What it means.** Message flow. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Message flow (bpmn.messageflow) between two elements.
data demo {
    object from_side "From" { kind: "flow.start"; }
    object to_side "To" { kind: "flow.start"; }
    relation shows "Message flow" @from_side -> @to_side {
        kind: "bpmn.messageflow";
    }
}

view picture "Message flow" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### has input (`tree.input`)

![What the “has input” line looks like](assets/relations/tree-input.svg)

**What it means.** has input. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// has input (tree.input) between two elements.
data demo {
    object from_side "From" { kind: "tree.gate"; }
    object to_side "To" { kind: "tree.gate"; }
    relation shows "has input" @from_side -> @to_side {
        kind: "tree.input";
    }
}

view picture "has input" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Information requirement (`dmn.inforeq`)

![What the “Information requirement” line looks like](assets/relations/dmn-inforeq.svg)

**What it means.** Requires information. It ends with a filled arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Information requirement (dmn.inforeq) — information flows into the decision.
data demo {
    object from_side "From" { kind: "dmn.inputdata"; }
    object to_side "To" { kind: "dmn.decision"; }
    relation shows "Information requirement" @from_side -> @to_side {
        kind: "dmn.inforeq";
    }
}

view picture "Information requirement" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Knowledge requirement (`dmn.knowledgereq`)

![What the “Knowledge requirement” line looks like](assets/relations/dmn-knowledgereq.svg)

**What it means.** Requires knowledge. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Knowledge requirement (dmn.knowledgereq) — a business knowledge model the decision calls on.
data demo {
    object from_side "From" { kind: "dmn.bkm"; }
    object to_side "To" { kind: "dmn.decision"; }
    relation shows "Knowledge requirement" @from_side -> @to_side {
        kind: "dmn.knowledgereq";
    }
}

view picture "Knowledge requirement" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Authority requirement (`dmn.authorityreq`)

![What the “Authority requirement” line looks like](assets/relations/dmn-authorityreq.svg)

**What it means.** Has authority. It starts with a circle mark and ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Authority requirement (dmn.authorityreq) — the knowledge source governing the decision.
data demo {
    object from_side "From" { kind: "dmn.knowledgesource"; }
    object to_side "To" { kind: "dmn.decision"; }
    relation shows "Authority requirement" @from_side -> @to_side {
        kind: "dmn.authorityreq";
    }
}

view picture "Authority requirement" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Links process (`epk.links`)

![What the “Links process” line looks like](assets/relations/epk-links.svg)

**What it means.** Links process. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Links process (epk.links) between two elements.
data demo {
    object from_side "From" { kind: "epk.processlink"; }
    object to_side "To" { kind: "epk.event"; }
    relation shows "Links process" @from_side -> @to_side {
        kind: "epk.links";
    }
}

view picture "Links process" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Channel (`sdl.channel`)

![What the “Channel” line looks like](assets/relations/sdl-channel.svg)

**What it means.** Carries. It ends with a open arrowhead — read it in the arrow direction: “From → To”.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Channel (sdl.channel) between two elements.
data demo {
    object from_side "From" { kind: "sdl.block"; }
    object to_side "To" { kind: "sdl.block"; }
    relation shows "Channel" @from_side -> @to_side {
        kind: "sdl.channel";
    }
}

view picture "Channel" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

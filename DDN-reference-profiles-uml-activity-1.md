[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# uml.activity@1

Flow nodes plus fork/join bars and object nodes; swimlane partitions as view frames with declared node membership.

graph projection Activity-style flow with partitions

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-uml-activity-1)

## Primary palette

[`flow.decision`](DDN-reference-roles-flow-decision) [`flow.end`](DDN-reference-roles-flow-end) [`flow.forkjoin`](DDN-reference-roles-flow-forkjoin) [`flow.objectnode`](DDN-reference-roles-flow-objectnode) [`flow.process`](DDN-reference-roles-flow-process) [`flow.start`](DDN-reference-roles-flow-start)

Additional context roles

[`flow.acceptsignal`](DDN-reference-roles-flow-acceptsignal) [`flow.annotation`](DDN-reference-roles-flow-annotation) [`flow.callconversation`](DDN-reference-roles-flow-callconversation) [`flow.card`](DDN-reference-roles-flow-card) [`flow.choreotask`](DDN-reference-roles-flow-choreotask) [`flow.collate`](DDN-reference-roles-flow-collate) [`flow.connector`](DDN-reference-roles-flow-connector) [`flow.conversation`](DDN-reference-roles-flow-conversation) [`flow.datainput`](DDN-reference-roles-flow-datainput) [`flow.dataobject`](DDN-reference-roles-flow-dataobject) [`flow.dataoutput`](DDN-reference-roles-flow-dataoutput) [`flow.datastore`](DDN-reference-roles-flow-datastore) [`flow.delay`](DDN-reference-roles-flow-delay) [`flow.display`](DDN-reference-roles-flow-display) [`flow.document`](DDN-reference-roles-flow-document) [`flow.flowfinal`](DDN-reference-roles-flow-flowfinal) [`flow.gateway`](DDN-reference-roles-flow-gateway) [`flow.group`](DDN-reference-roles-flow-group) [`flow.intermediate`](DDN-reference-roles-flow-intermediate) [`flow.io`](DDN-reference-roles-flow-io) [`flow.isoextract`](DDN-reference-roles-flow-isoextract) [`flow.isomerge`](DDN-reference-roles-flow-isomerge) [`flow.loopend`](DDN-reference-roles-flow-loopend) [`flow.loopstart`](DDN-reference-roles-flow-loopstart) [`flow.manualinput`](DDN-reference-roles-flow-manualinput) [`flow.manualop`](DDN-reference-roles-flow-manualop) [`flow.merge`](DDN-reference-roles-flow-merge) [`flow.offpage`](DDN-reference-roles-flow-offpage) [`flow.parallelmode`](DDN-reference-roles-flow-parallelmode) [`flow.preparation`](DDN-reference-roles-flow-preparation) [`flow.sendsignal`](DDN-reference-roles-flow-sendsignal) [`flow.sort`](DDN-reference-roles-flow-sort) [`flow.storage`](DDN-reference-roles-flow-storage) [`flow.subconversation`](DDN-reference-roles-flow-subconversation) [`flow.subprocess`](DDN-reference-roles-flow-subprocess) [`flow.timeevent`](DDN-reference-roles-flow-timeevent)

## Relationship roles

[`uml.flow`](DDN-reference-roles-relation-uml-flow)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `uml.flow` | flow.acceptsignal, flow.choreotask, flow.connector, flow.decision, flow.end, flow.flowfinal, flow.forkjoin, flow.gateway, flow.group, flow.intermediate, flow.io, flow.merge, flow.objectnode, flow.process, flow.sendsignal, flow.start, flow.subprocess, flow.timeevent | flow.acceptsignal, flow.choreotask, flow.connector, flow.decision, flow.end, flow.flowfinal, flow.forkjoin, flow.gateway, flow.group, flow.intermediate, flow.io, flow.merge, flow.objectnode, flow.process, flow.sendsignal, flow.start, flow.subprocess, flow.timeevent | Not allowed |

## Profile verification

- Retain flow start/end, reachability and named-decision-branch checks.

- Partition references name declared lanes; fork/join counts balance under the current structural check.

- Activity edges use uml.flow rather than ordinary flow.next.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "uml.activity@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create actions/control nodes; add named lane frames; assign partitions; connect flows and label decisions.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- interruptible regions

- pins and parameter sets

- full UML conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/uml-activity-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sysml.activity@1

SysML 1.6 activity diagram: rebadge of the uml.activity@2 machinery plus SysML edge annotations — x_flow rate/probability/continuous on activity edges; streaming pins via x_pin.

graph projection SysML activity diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sysml-activity-1)

## Primary palette

[`flow.acceptsignal`](DDN-reference-roles-flow-acceptsignal) [`flow.decision`](DDN-reference-roles-flow-decision) [`flow.end`](DDN-reference-roles-flow-end) [`flow.flowfinal`](DDN-reference-roles-flow-flowfinal) [`flow.forkjoin`](DDN-reference-roles-flow-forkjoin) [`flow.merge`](DDN-reference-roles-flow-merge) [`flow.objectnode`](DDN-reference-roles-flow-objectnode) [`flow.process`](DDN-reference-roles-flow-process) [`flow.sendsignal`](DDN-reference-roles-flow-sendsignal) [`flow.start`](DDN-reference-roles-flow-start) [`flow.subprocess`](DDN-reference-roles-flow-subprocess) [`flow.timeevent`](DDN-reference-roles-flow-timeevent)

Additional context roles

[`flow.annotation`](DDN-reference-roles-flow-annotation) [`flow.callconversation`](DDN-reference-roles-flow-callconversation) [`flow.card`](DDN-reference-roles-flow-card) [`flow.choreotask`](DDN-reference-roles-flow-choreotask) [`flow.collate`](DDN-reference-roles-flow-collate) [`flow.connector`](DDN-reference-roles-flow-connector) [`flow.conversation`](DDN-reference-roles-flow-conversation) [`flow.datainput`](DDN-reference-roles-flow-datainput) [`flow.dataobject`](DDN-reference-roles-flow-dataobject) [`flow.dataoutput`](DDN-reference-roles-flow-dataoutput) [`flow.datastore`](DDN-reference-roles-flow-datastore) [`flow.delay`](DDN-reference-roles-flow-delay) [`flow.display`](DDN-reference-roles-flow-display) [`flow.document`](DDN-reference-roles-flow-document) [`flow.gateway`](DDN-reference-roles-flow-gateway) [`flow.group`](DDN-reference-roles-flow-group) [`flow.intermediate`](DDN-reference-roles-flow-intermediate) [`flow.io`](DDN-reference-roles-flow-io) [`flow.isoextract`](DDN-reference-roles-flow-isoextract) [`flow.isomerge`](DDN-reference-roles-flow-isomerge) [`flow.loopend`](DDN-reference-roles-flow-loopend) [`flow.loopstart`](DDN-reference-roles-flow-loopstart) [`flow.manualinput`](DDN-reference-roles-flow-manualinput) [`flow.manualop`](DDN-reference-roles-flow-manualop) [`flow.offpage`](DDN-reference-roles-flow-offpage) [`flow.parallelmode`](DDN-reference-roles-flow-parallelmode) [`flow.preparation`](DDN-reference-roles-flow-preparation) [`flow.sort`](DDN-reference-roles-flow-sort) [`flow.storage`](DDN-reference-roles-flow-storage) [`flow.subconversation`](DDN-reference-roles-flow-subconversation)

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

- Merge fans in at least two and out exactly one.

- Pins belong to permitted action kinds; interrupt/exception edges preserve explicit ownership and marker rules.

- Streaming/typed pin notation does not introduce object-flow type inference, activity execution or collection expansion.

- Reuse the named base machinery while retaining this profile identity, method route, styling scope and exclusions. Renderer reuse does not import unrelated method permissions.

- SysML activity edges may display rate/probability/continuous annotations and streaming pins; annotations are not evaluated.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sysml.activity@1"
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

- SysML XMI interchange

- SysML 2.0 deferred to a future profile family

- rate/probability evaluation

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sysml-activity-1.html). Current contract: `ddn-next-1`, utility API 1.0.

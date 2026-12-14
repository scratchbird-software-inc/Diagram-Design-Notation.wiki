[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# bpmn.choreography@1

BPMN 2.0.2 choreography: choreography tasks with two or more participant bands (x_bands), multi-instance bands, choreography subprocesses and gateways, sequence flows between task bands.

graph projection BPMN choreography diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-bpmn-choreography-1)

## Primary palette

[`flow.choreotask`](DDN-reference-roles-flow-choreotask) [`flow.end`](DDN-reference-roles-flow-end) [`flow.gateway`](DDN-reference-roles-flow-gateway) [`flow.intermediate`](DDN-reference-roles-flow-intermediate) [`flow.start`](DDN-reference-roles-flow-start)

Additional context roles

[`flow.acceptsignal`](DDN-reference-roles-flow-acceptsignal) [`flow.annotation`](DDN-reference-roles-flow-annotation) [`flow.callconversation`](DDN-reference-roles-flow-callconversation) [`flow.card`](DDN-reference-roles-flow-card) [`flow.collate`](DDN-reference-roles-flow-collate) [`flow.connector`](DDN-reference-roles-flow-connector) [`flow.conversation`](DDN-reference-roles-flow-conversation) [`flow.datainput`](DDN-reference-roles-flow-datainput) [`flow.dataobject`](DDN-reference-roles-flow-dataobject) [`flow.dataoutput`](DDN-reference-roles-flow-dataoutput) [`flow.datastore`](DDN-reference-roles-flow-datastore) [`flow.decision`](DDN-reference-roles-flow-decision) [`flow.delay`](DDN-reference-roles-flow-delay) [`flow.display`](DDN-reference-roles-flow-display) [`flow.document`](DDN-reference-roles-flow-document) [`flow.flowfinal`](DDN-reference-roles-flow-flowfinal) [`flow.forkjoin`](DDN-reference-roles-flow-forkjoin) [`flow.group`](DDN-reference-roles-flow-group) [`flow.io`](DDN-reference-roles-flow-io) [`flow.isoextract`](DDN-reference-roles-flow-isoextract) [`flow.isomerge`](DDN-reference-roles-flow-isomerge) [`flow.loopend`](DDN-reference-roles-flow-loopend) [`flow.loopstart`](DDN-reference-roles-flow-loopstart) [`flow.manualinput`](DDN-reference-roles-flow-manualinput) [`flow.manualop`](DDN-reference-roles-flow-manualop) [`flow.merge`](DDN-reference-roles-flow-merge) [`flow.objectnode`](DDN-reference-roles-flow-objectnode) [`flow.offpage`](DDN-reference-roles-flow-offpage) [`flow.parallelmode`](DDN-reference-roles-flow-parallelmode) [`flow.preparation`](DDN-reference-roles-flow-preparation) [`flow.process`](DDN-reference-roles-flow-process) [`flow.sendsignal`](DDN-reference-roles-flow-sendsignal) [`flow.sort`](DDN-reference-roles-flow-sort) [`flow.storage`](DDN-reference-roles-flow-storage) [`flow.subconversation`](DDN-reference-roles-flow-subconversation) [`flow.subprocess`](DDN-reference-roles-flow-subprocess) [`flow.timeevent`](DDN-reference-roles-flow-timeevent)

## Relationship roles

[`bpmn.association`](DDN-reference-roles-relation-bpmn-association) [`bpmn.messageflow`](DDN-reference-roles-relation-bpmn-messageflow) [`flow.next`](DDN-reference-roles-relation-flow-next) [`uml.flow`](DDN-reference-roles-relation-uml-flow)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `bpmn.association` | flow.annotation, flow.choreotask, flow.datainput, flow.dataobject, flow.dataoutput, flow.datastore, flow.end, flow.gateway, flow.intermediate, flow.process, flow.start, flow.subprocess | flow.annotation, flow.choreotask, flow.datainput, flow.dataobject, flow.dataoutput, flow.datastore, flow.end, flow.gateway, flow.intermediate, flow.process, flow.start, flow.subprocess | Not allowed |
| `bpmn.messageflow` | flow.end, flow.gateway, flow.intermediate, flow.process, flow.start, flow.subprocess | flow.end, flow.gateway, flow.intermediate, flow.process, flow.start, flow.subprocess | Not allowed |
| `flow.next` | flow.card, flow.collate, flow.connector, flow.decision, flow.delay, flow.display, flow.document, flow.end, flow.io, flow.isoextract, flow.isomerge, flow.loopend, flow.loopstart, flow.manualinput, flow.manualop, flow.offpage, flow.parallelmode, flow.preparation, flow.process, flow.sort, flow.start, flow.storage, flow.subprocess | flow.card, flow.collate, flow.connector, flow.decision, flow.delay, flow.display, flow.document, flow.end, flow.io, flow.isoextract, flow.isomerge, flow.loopend, flow.loopstart, flow.manualinput, flow.manualop, flow.offpage, flow.parallelmode, flow.preparation, flow.process, flow.sort, flow.start, flow.storage, flow.subprocess | Not allowed |
| `uml.flow` | flow.acceptsignal, flow.choreotask, flow.connector, flow.decision, flow.end, flow.flowfinal, flow.forkjoin, flow.gateway, flow.group, flow.intermediate, flow.io, flow.merge, flow.objectnode, flow.process, flow.sendsignal, flow.start, flow.subprocess, flow.timeevent | flow.acceptsignal, flow.choreotask, flow.connector, flow.decision, flow.end, flow.flowfinal, flow.forkjoin, flow.gateway, flow.group, flow.intermediate, flow.io, flow.merge, flow.objectnode, flow.process, flow.sendsignal, flow.start, flow.subprocess, flow.timeevent | Not allowed |

## Profile verification

- Gateway type is explicit. Message flows cross pool boundaries; a message flow inside the same pool is invalid.

- Keep process sequence and message flow as separate verbs and symbols.

- Validate trigger against event position; boundary events attach to legal selected activities and retain interrupting status.

- Validate gateway fan/marker rules, task/activity decorators, data association endpoints and pool separation.

- Data/group/annotation items are not control-flow tasks; keep their distinct renderer and endpoint contracts.

- Choreography tasks have at least two distinct participant band names, with the schema maximum of six. The bounded contract does not add an unimplemented initiating-participant reference field.

- Pool participant references remain context, not ordinary choreography tasks; preserve band positions and message markers.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "bpmn.choreography@1",
  "region.title.side": "left"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create pool/lane frames and events/tasks/gateways; connect sequence or message flows; edit event/gateway metadata.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- BPMN XML/DI interchange

- execution semantics

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/bpmn-choreography-1.html). Current contract: `ddn-next-1`, utility API 1.0.

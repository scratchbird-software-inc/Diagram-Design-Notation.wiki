[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# flow.iso5807@1

Full ISO 5807 (1985) flowchart symbol set: the flow.basic@1 vocabulary plus manual input, manual operation, preparation, display, delay, loop start/end, merge/extract, card, collate, sort and parallel mode. Closed flowchart structure rules as flow.basic@1 (start+end, flow.next links, named decision branches).

graph projection ISO 5807 flowchart

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-flow-iso5807-1)

## Primary palette

[`flow.card`](DDN-reference-roles-flow-card) [`flow.collate`](DDN-reference-roles-flow-collate) [`flow.decision`](DDN-reference-roles-flow-decision) [`flow.delay`](DDN-reference-roles-flow-delay) [`flow.display`](DDN-reference-roles-flow-display) [`flow.document`](DDN-reference-roles-flow-document) [`flow.end`](DDN-reference-roles-flow-end) [`flow.io`](DDN-reference-roles-flow-io) [`flow.isoextract`](DDN-reference-roles-flow-isoextract) [`flow.isomerge`](DDN-reference-roles-flow-isomerge) [`flow.loopend`](DDN-reference-roles-flow-loopend) [`flow.loopstart`](DDN-reference-roles-flow-loopstart) [`flow.manualinput`](DDN-reference-roles-flow-manualinput) [`flow.manualop`](DDN-reference-roles-flow-manualop) [`flow.parallelmode`](DDN-reference-roles-flow-parallelmode) [`flow.preparation`](DDN-reference-roles-flow-preparation) [`flow.process`](DDN-reference-roles-flow-process) [`flow.sort`](DDN-reference-roles-flow-sort) [`flow.start`](DDN-reference-roles-flow-start) [`flow.subprocess`](DDN-reference-roles-flow-subprocess)

Additional context roles

[`flow.acceptsignal`](DDN-reference-roles-flow-acceptsignal) [`flow.annotation`](DDN-reference-roles-flow-annotation) [`flow.callconversation`](DDN-reference-roles-flow-callconversation) [`flow.choreotask`](DDN-reference-roles-flow-choreotask) [`flow.connector`](DDN-reference-roles-flow-connector) [`flow.conversation`](DDN-reference-roles-flow-conversation) [`flow.datainput`](DDN-reference-roles-flow-datainput) [`flow.dataobject`](DDN-reference-roles-flow-dataobject) [`flow.dataoutput`](DDN-reference-roles-flow-dataoutput) [`flow.datastore`](DDN-reference-roles-flow-datastore) [`flow.flowfinal`](DDN-reference-roles-flow-flowfinal) [`flow.forkjoin`](DDN-reference-roles-flow-forkjoin) [`flow.gateway`](DDN-reference-roles-flow-gateway) [`flow.group`](DDN-reference-roles-flow-group) [`flow.intermediate`](DDN-reference-roles-flow-intermediate) [`flow.merge`](DDN-reference-roles-flow-merge) [`flow.objectnode`](DDN-reference-roles-flow-objectnode) [`flow.offpage`](DDN-reference-roles-flow-offpage) [`flow.sendsignal`](DDN-reference-roles-flow-sendsignal) [`flow.storage`](DDN-reference-roles-flow-storage) [`flow.subconversation`](DDN-reference-roles-flow-subconversation) [`flow.timeevent`](DDN-reference-roles-flow-timeevent)

## Relationship roles

[`flow.next`](DDN-reference-roles-relation-flow-next)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `flow.next` | flow.card, flow.collate, flow.connector, flow.decision, flow.delay, flow.display, flow.document, flow.end, flow.io, flow.isoextract, flow.isomerge, flow.loopend, flow.loopstart, flow.manualinput, flow.manualop, flow.offpage, flow.parallelmode, flow.preparation, flow.process, flow.sort, flow.start, flow.storage, flow.subprocess | flow.card, flow.collate, flow.connector, flow.decision, flow.delay, flow.display, flow.document, flow.end, flow.io, flow.isoextract, flow.isomerge, flow.loopend, flow.loopstart, flow.manualinput, flow.manualop, flow.offpage, flow.parallelmode, flow.preparation, flow.process, flow.sort, flow.start, flow.storage, flow.subprocess | Not allowed |

## Profile verification

- Completed control flow needs a start and end; starts have no incoming and ends no outgoing control edge.

- Every decision has at least two outgoing edges with distinct, nonempty author branch labels.

- Every active node is reachable from a start and can reach an end; cycles are allowed when an exit remains possible.

- Retain each ISO-style silhouette and its role identity; shared flow structural checks still apply. Symbol availability does not claim certification.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "flow.iso5807@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Drop a flow symbol, connect next edges, name decision branches, validate reachability.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- ISO interchange formats

- flowchart execution

- formal ISO certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/flow-iso5807-1.html). Current contract: `ddn-next-1`, utility API 1.0.

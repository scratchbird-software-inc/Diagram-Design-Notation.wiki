[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# bpmn.conversation@1

BPMN 2.0.2 conversation: conversation/sub-conversation/call-conversation hexagon nodes, conversation links to participants (pool machinery), participant bands.

graph projection BPMN conversation diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-bpmn-conversation-1)

## Primary palette

[`flow.callconversation`](DDN-reference-roles-flow-callconversation) [`flow.conversation`](DDN-reference-roles-flow-conversation) [`flow.subconversation`](DDN-reference-roles-flow-subconversation)

Additional context roles

[`flow.process`](DDN-reference-roles-flow-process) [`flow.subprocess`](DDN-reference-roles-flow-subprocess) [`object`](DDN-reference-roles-object) [`uml.actor`](DDN-reference-roles-uml-actor)

## Relationship roles

[`bpmn.conversationlink`](DDN-reference-roles-relation-bpmn-conversationlink)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `bpmn.conversationlink` | flow.process, flow.subprocess, uml.actor | flow.callconversation, flow.conversation, flow.subconversation | Not allowed |

## Profile verification

- Conversation links connect a pool/participant to a conversation node under their explicit endpoint rules.

- Conversation/subconversation/callconversation glyphs remain distinct; sequence flow is not substituted for a conversation link.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "bpmn.conversation@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create participant pools and conversation nodes; connect conversation links; edit labels.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- BPMN XML/DI interchange

- execution semantics

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/bpmn-conversation-1.html). Current contract: `ddn-next-1`, utility API 1.0.

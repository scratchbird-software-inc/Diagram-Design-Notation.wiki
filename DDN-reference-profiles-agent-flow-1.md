[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# agent.flow@1

AI agent workflow: start, agents, the tools, models and memory they call, human checkpoints, decisions and an end, with hand-offs between agents. Drawn workflow only: nothing runs.

graph projection AI agent workflow

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-agent-flow-1)

## Primary palette

[`agent.start`](DDN-reference-roles-agent-start) [`agent.end`](DDN-reference-roles-agent-end) [`agent.agent`](DDN-reference-roles-agent-agent) [`agent.tool`](DDN-reference-roles-agent-tool) [`agent.model`](DDN-reference-roles-agent-model) [`agent.human`](DDN-reference-roles-agent-human) [`agent.memory`](DDN-reference-roles-agent-memory) [`flow.decision`](DDN-reference-roles-flow-decision)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`agent.flow`](DDN-reference-roles-relation-agent-flow) [`agent.call`](DDN-reference-roles-relation-agent-call) [`agent.handoff`](DDN-reference-roles-relation-agent-handoff)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `agent.flow` | agent.start, agent.agent, agent.human, flow.decision | agent.agent, agent.human, flow.decision, agent.end | Not allowed |
| `agent.call` | agent.agent | agent.tool, agent.model, agent.memory | Not allowed |
| `agent.handoff` | agent.agent | agent.agent | Not allowed |

## Profile verification

- Steps (agent.start, agent.agent, agent.human, flow.decision, agent.end) are joined by agent.flow arrows and laid out left to right. agent.call joins an agent to the tool, model or memory it calls (dashed, arrowheads at both ends); agent.handoff joins one agent to another (bold arrow).

- A workflow has at most one start (error DDN-AGENT-START); an end should be reachable from the start (warning DDN-AGENT-END); a flow.decision should have at least two outgoing flows (warning DDN-AGENT-DECISION). Notes are drawn beside the workflow.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "agent.flow@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create steps, tools, models and memory; connect steps with flows, agents to what they call, and hand-offs between agents.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- running agents or tools

- prompts and model parameters

- cost and timing

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/agent-flow-1.html). Current contract: `ddn-next-1`, utility API 1.0.

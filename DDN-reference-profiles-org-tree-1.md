[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# org.tree@1

Single-root reporting hierarchy of org/team/role participants, rendered with the native tree layout.

graph projection Organisation chart

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-org-tree-1)

## Primary palette

[`analysis.role`](DDN-reference-roles-analysis-role) [`organization`](DDN-reference-roles-organization) [`role`](DDN-reference-roles-role) [`team`](DDN-reference-roles-team)

## Relationship roles

[`reports_to`](DDN-reference-roles-relation-reports-to)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `reports_to` | analysis.role, organization, role, team | analysis.role, organization, role, team | Not allowed |

## Profile verification

- Exactly one root, no directed cycle and no node with multiple incoming managers.

- Preserve current role direction manager → report; the proposed generic reports-to pattern has the reverse direction and cannot be substituted blindly.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "org.tree@1",
  "layout.algorithm": "tree",
  "layout.direction": "down"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create participant; connect manager to report; reparent by replacing the old incoming link in the same edit.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- matrix organizations (multiple parents)

- dotted-line reports

- HR-system synchronisation

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/org-tree-1.html). Current contract: `ddn-next-1`, utility API 1.0.

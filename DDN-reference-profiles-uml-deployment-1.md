[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# uml.deployment@1

UML 2.5.1 deployment diagrams: nodes/devices/execution environments (3D-box), artifacts (document icon), deploy/manifest dependencies, communication paths with multiplicity, node nesting via frames, deployed components.

graph projection UML deployment diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-uml-deployment-1)

## Primary palette

[`uml.artifact`](DDN-reference-roles-uml-artifact) [`uml.component`](DDN-reference-roles-uml-component) [`uml.device`](DDN-reference-roles-uml-device) [`uml.executionenv`](DDN-reference-roles-uml-executionenv) [`uml.node`](DDN-reference-roles-uml-node)

## Relationship roles

[`uml.commpath`](DDN-reference-roles-relation-uml-commpath) [`uml.dependency`](DDN-reference-roles-relation-uml-dependency) [`uml.deploy`](DDN-reference-roles-relation-uml-deploy) [`uml.manifest`](DDN-reference-roles-relation-uml-manifest)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `uml.commpath` | uml.device, uml.executionenv, uml.node | uml.device, uml.executionenv, uml.node | Not allowed |
| `uml.dependency` | uml.component | uml.component | Not allowed |
| `uml.deploy` | uml.artifact, uml.component, uml.device, uml.executionenv, uml.node | uml.device, uml.executionenv, uml.node | Not allowed |
| `uml.manifest` | uml.artifact | uml.artifact, uml.component | Not allowed |

## Profile verification

- Deployment and manifestation have different registered endpoint directions.

- Communication-path ends may carry multiplicity/roles but no qualifiers.

- Nesting frames scope to node/device/execution-environment elements; preserve 3D node and artifact document glyphs.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "uml.deployment@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create node/device/environment/artifact; place scoped frames; connect deploy, manifest and communication paths.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- middleware-specific deployment models

- artifact content descriptors

- topology discovery

- communication-path protocol vocabulary

- formal UML conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/uml-deployment-1.html). Current contract: `ddn-next-1`, utility API 1.0.

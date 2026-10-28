[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sysml.package@1

SysML 1.6 package diagram: uml.package vocabulary with uml.import/uml.access/uml.merge; thin profile over the UML package machinery.

graph projection SysML package diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sysml-package-1)

## Primary palette

[`uml.package`](DDN-reference-roles-uml-package)

Additional context roles

[`sysml.block`](DDN-reference-roles-sysml-block) [`sysml.constraint`](DDN-reference-roles-sysml-constraint) [`sysml.flowspec`](DDN-reference-roles-sysml-flowspec) [`sysml.interfaceblock`](DDN-reference-roles-sysml-interfaceblock) [`sysml.testcase`](DDN-reference-roles-sysml-testcase) [`sysml.valuetype`](DDN-reference-roles-sysml-valuetype) [`uml.actor`](DDN-reference-roles-uml-actor) [`uml.artifact`](DDN-reference-roles-uml-artifact) [`uml.class`](DDN-reference-roles-uml-class) [`uml.collaboration`](DDN-reference-roles-uml-collaboration) [`uml.component`](DDN-reference-roles-uml-component) [`uml.device`](DDN-reference-roles-uml-device) [`uml.enumeration`](DDN-reference-roles-uml-enumeration) [`uml.executionenv`](DDN-reference-roles-uml-executionenv) [`uml.interface`](DDN-reference-roles-uml-interface) [`uml.metaclass`](DDN-reference-roles-uml-metaclass) [`uml.node`](DDN-reference-roles-uml-node) [`uml.stereotype`](DDN-reference-roles-uml-stereotype) [`uml.subject`](DDN-reference-roles-uml-subject) [`uml.usecase`](DDN-reference-roles-uml-usecase)

## Relationship roles

[`uml.access`](DDN-reference-roles-relation-uml-access) [`uml.import`](DDN-reference-roles-relation-uml-import) [`uml.merge`](DDN-reference-roles-relation-uml-merge)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `uml.access` | uml.package | uml.class, uml.component, uml.enumeration, uml.interface, uml.package | Not allowed |
| `uml.import` | uml.package | uml.class, uml.component, uml.enumeration, uml.interface, uml.package | Not allowed |
| `uml.merge` | uml.package | uml.package | Not allowed |

## Profile verification

- Reuse package ownership/import/access/merge contracts, including ownership cycles, private import restrictions and ancestor merge checks.

- Package library resolution beyond explicit workspace references is outside this profile.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sysml.package@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create package, declare ownership and visibility; connect import/access/merge.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- SysML XMI interchange

- SysML 2.0 deferred to a future profile family

- model library resolution semantics

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sysml-package-1.html). Current contract: `ddn-next-1`, utility API 1.0.

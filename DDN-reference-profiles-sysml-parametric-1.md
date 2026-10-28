[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sysml.parametric@1

Constraint blocks carrying formula text, each bound to exactly two endpoints. Profile-level coverage, not SysML conformance.

graph projection Parametric constraint view

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sysml-parametric-1)

## Primary palette

[`sysml.block`](DDN-reference-roles-sysml-block) [`sysml.constraint`](DDN-reference-roles-sysml-constraint)

Additional context roles

[`req.requirement`](DDN-reference-roles-req-requirement) [`req.test`](DDN-reference-roles-req-test) [`sysml.testcase`](DDN-reference-roles-sysml-testcase)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`sysml.allocate`](DDN-reference-roles-relation-sysml-allocate) [`sysml.flow`](DDN-reference-roles-relation-sysml-flow) [`uml.generalization`](DDN-reference-roles-relation-uml-generalization)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.testcase | req.requirement, req.test, sysml.block, sysml.constraint, sysml.testcase | Allowed |
| `sysml.allocate` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.testcase | req.requirement, req.test, sysml.block, sysml.constraint, sysml.testcase | Not allowed |
| `sysml.flow` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.testcase | req.requirement, req.test, sysml.block, sysml.constraint, sysml.testcase | Not allowed |
| `uml.generalization` | sysml.block | sysml.block | Not allowed |

## Profile verification

- Version-1 ports belong only to blocks; fields retain the bounded block member notation.

- BDD emphasizes definitions and IBD emphasizes parts/ports/flows; the selected profile identity remains visible even when they share the renderer.

- Every selected constraint binds exactly two endpoints in this version. Binding represents an equation relationship without evaluating it.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sysml.parametric@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create block; edit fields/ports; connect allocation or flow under exact endpoint rules.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- equation solving or evaluation

- SysML XMI interchange

- full SysML conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sysml-parametric-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sysml.parametric@2

sysml.parametric@1 with the two-binding limit relaxed: constraints bind one or more endpoints; constraint parameters display as a compartment.

graph projection SysML parametric diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sysml-parametric-2)

## Primary palette

[`sysml.block`](DDN-reference-roles-sysml-block) [`sysml.constraint`](DDN-reference-roles-sysml-constraint) [`sysml.flowspec`](DDN-reference-roles-sysml-flowspec) [`sysml.interfaceblock`](DDN-reference-roles-sysml-interfaceblock) [`sysml.testcase`](DDN-reference-roles-sysml-testcase) [`sysml.valuetype`](DDN-reference-roles-sysml-valuetype)

Additional context roles

[`req.requirement`](DDN-reference-roles-req-requirement) [`req.test`](DDN-reference-roles-req-test)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`sysml.allocate`](DDN-reference-roles-relation-sysml-allocate) [`sysml.composition`](DDN-reference-roles-relation-sysml-composition) [`sysml.copy`](DDN-reference-roles-relation-sysml-copy) [`sysml.derive`](DDN-reference-roles-relation-sysml-derive) [`sysml.flow`](DDN-reference-roles-relation-sysml-flow) [`sysml.master`](DDN-reference-roles-relation-sysml-master) [`sysml.refine`](DDN-reference-roles-relation-sysml-refine) [`sysml.satisfy`](DDN-reference-roles-relation-sysml-satisfy) [`sysml.trace`](DDN-reference-roles-relation-sysml-trace) [`sysml.verify`](DDN-reference-roles-relation-sysml-verify) [`uml.generalization`](DDN-reference-roles-relation-uml-generalization)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Allowed |
| `sysml.allocate` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.composition` | req.requirement, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.valuetype | req.requirement, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.valuetype | Not allowed |
| `sysml.copy` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.derive` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.flow` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.master` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.refine` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.satisfy` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.trace` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.verify` | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `uml.generalization` | sysml.block, sysml.interfaceblock, sysml.valuetype | sysml.block, sysml.interfaceblock, sysml.valuetype | Not allowed |

## Profile verification

- Version-1 ports belong only to blocks; fields retain the bounded block member notation.

- BDD emphasizes definitions and IBD emphasizes parts/ports/flows; the selected profile identity remains visible even when they share the renderer.

- Version 2 adds proxy/full/conjugated port glyphs, multiplicity and bounded nested ports.

- Item-flow endpoints must be legal ports and declared direction/typing remains intact; no propagation/evaluation is inferred.

- Every selected constraint binds at least one endpoint, replacing the version-1 exactly-two limit. Show constraint parameters; equation text is not evaluated.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sysml.parametric@2"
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

- SysML XMI interchange

- SysML 2.0 deferred to a future profile family

- equation solving/evaluation

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sysml-parametric-2.html). Current contract: `ddn-next-1`, utility API 1.0.

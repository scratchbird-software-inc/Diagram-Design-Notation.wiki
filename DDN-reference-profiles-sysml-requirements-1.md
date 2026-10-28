[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sysml.requirements@1

SysML 1.6 requirements diagram: requirements with id/text compartments, test cases, «deriveReqt»/«satisfy»/«verify»/«refine»/«trace»/«copy»/«master» dependencies, composition containment.

graph projection SysML requirements diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sysml-requirements-1)

## Primary palette

[`req.implementation`](DDN-reference-roles-req-implementation) [`req.requirement`](DDN-reference-roles-req-requirement) [`sysml.block`](DDN-reference-roles-sysml-block) [`sysml.testcase`](DDN-reference-roles-sysml-testcase)

Additional context roles

[`req.test`](DDN-reference-roles-req-test) [`sysml.constraint`](DDN-reference-roles-sysml-constraint) [`sysml.flowspec`](DDN-reference-roles-sysml-flowspec) [`sysml.interfaceblock`](DDN-reference-roles-sysml-interfaceblock) [`sysml.valuetype`](DDN-reference-roles-sysml-valuetype)

## Relationship roles

[`sysml.allocate`](DDN-reference-roles-relation-sysml-allocate) [`sysml.composition`](DDN-reference-roles-relation-sysml-composition) [`sysml.copy`](DDN-reference-roles-relation-sysml-copy) [`sysml.derive`](DDN-reference-roles-relation-sysml-derive) [`sysml.flow`](DDN-reference-roles-relation-sysml-flow) [`sysml.master`](DDN-reference-roles-relation-sysml-master) [`sysml.refine`](DDN-reference-roles-relation-sysml-refine) [`sysml.satisfy`](DDN-reference-roles-relation-sysml-satisfy) [`sysml.trace`](DDN-reference-roles-relation-sysml-trace) [`sysml.verify`](DDN-reference-roles-relation-sysml-verify) [`uml.generalization`](DDN-reference-roles-relation-uml-generalization)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.allocate` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.composition` | req.requirement, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.valuetype | req.requirement, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.valuetype | Not allowed |
| `sysml.copy` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.derive` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.flow` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.master` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.refine` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.satisfy` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.trace` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `sysml.verify` | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | req.implementation, req.requirement, req.test, sysml.block, sysml.constraint, sysml.flowspec, sysml.interfaceblock, sysml.testcase, sysml.valuetype | Not allowed |
| `uml.generalization` | sysml.block, sysml.interfaceblock, sysml.valuetype | sysml.block, sysml.interfaceblock, sysml.valuetype | Not allowed |

## Profile verification

- Use nonempty unique requirement codes and text, plus the registered SysML dependency directions.

- Verify originates from a permitted test role; satisfy originates from a permitted implementation role; copy/master/derive retain distinct meanings.

- Traceability is not formal requirement proof.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sysml.requirements@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create requirement or test/implementation context; edit code/text; draw the selected dependency role.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- SysML XMI interchange

- SysML 2.0 deferred to a future profile family

- requirement formal verification

- formal OMG certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sysml-requirements-1.html). Current contract: `ddn-next-1`, utility API 1.0.

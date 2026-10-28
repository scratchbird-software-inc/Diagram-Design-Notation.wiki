[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# dfd.yourdon@1

Circular processes; parallel-line stores; rectangular external entities.

graph projection Yourdon-style DFD

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-dfd-yourdon-1)

## Primary palette

[`dfd.external`](DDN-reference-roles-dfd-external) [`dfd.process`](DDN-reference-roles-dfd-process) [`dfd.store`](DDN-reference-roles-dfd-store)

## Relationship roles

[`dfd.data`](DDN-reference-roles-relation-dfd-data)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `dfd.data` | dfd.external, dfd.process, dfd.store | dfd.external, dfd.process, dfd.store | Not allowed |

## Profile verification

- Each process has a distinct nonempty process number and both incoming and outgoing data flow.

- Every flow has a process at one end; external-to-store, store-to-store and external-to-external bypasses are rejected.

- Preserve the selected method silhouettes: Gane–Sarson numbered three-compartment process/open store; Yourdon circular process/parallel-line store.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "dfd.yourdon@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create process/store/external node; edit process number and label; connect named data flows.

- Keep the two profiles separately selectable; switching changes presentation while preserving shared semantic references.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- complete SSADM lifecycle

- method certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/dfd-yourdon-1.html). Current contract: `ddn-next-1`, utility API 1.0.

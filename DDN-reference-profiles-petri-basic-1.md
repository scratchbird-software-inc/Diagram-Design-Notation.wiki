[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# petri.basic@1

ISO/IEC 15909 Petri net notation: places (circles) with token counts, transitions (bars), weighted arcs, inhibitor arcs (open-circle end), test/read arcs (dashed), markings via records. Bipartite graph enforced: places connect only to transitions and vice versa.

graph projection Petri net

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-petri-basic-1)

## Primary palette

[`petri.place`](DDN-reference-roles-petri-place) [`petri.transition`](DDN-reference-roles-petri-transition)

## Relationship roles

[`petri.arc`](DDN-reference-roles-relation-petri-arc) [`petri.inhibitor`](DDN-reference-roles-relation-petri-inhibitor) [`petri.testarc`](DDN-reference-roles-relation-petri-testarc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `petri.arc` | petri.place, petri.transition | petri.place, petri.transition | Not allowed |
| `petri.inhibitor` | petri.place | petri.transition | Not allowed |
| `petri.testarc` | petri.place, petri.transition | petri.place, petri.transition | Not allowed |

## Profile verification

- Arcs are bipartite between place and transition; each registered arc role retains its direction.

- Token counts are integers >=0; explicit arc weights are integers >=1, not zero.

- Draw place markings and transition bars; inhibitor and test arcs remain separate verbs.

- Weight metadata applies to petri.arc and petri.testarc; inhibitor arcs do not accept a weight field. Tokens metadata belongs only to petri.place.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "petri.basic@1",
  "petri.tokens": 0,
  "petri.weight": 1
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create place/transition; edit supplied token count or positive arc weight; connect ordinary/inhibitor/test arc.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- reachability/coverability analysis

- PNML interchange

- net execution/simulation

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/petri-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

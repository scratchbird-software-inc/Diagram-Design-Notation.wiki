[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# fbd.basic@1

IEC 61131-3 FBD: function blocks (rect with name/type header and typed pins), typed wire connections (BOOL/INT/DINT/REAL/TIME/STRING/WORD), negation bubbles on BOOL pins, feedback loops allowed. Ladder (LD) hosting follows in a later item.

graph projection IEC 61131-3 function block diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-fbd-basic-1)

## Primary palette

[`fbd.block`](DDN-reference-roles-fbd-block) [`fbd.variable`](DDN-reference-roles-fbd-variable)

## Relationship roles

[`fbd.wire`](DDN-reference-roles-relation-fbd-wire)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `fbd.wire` | fbd.block, fbd.variable | fbd.block, fbd.variable | Not allowed |

## Profile verification

- Pins declare BOOL/INT/DINT/REAL/TIME/STRING/WORD; wire endpoint types match.

- Negation is allowed only on BOOL pins. Feedback cycles are legal and do not trigger a generic DAG rule.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "fbd.basic@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create block/variable; add typed pins; connect wire; toggle BOOL negation; inspect mismatches.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- PLC execution/compilation

- IEC interchange (XML) formats

- formal IEC certification

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/fbd-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

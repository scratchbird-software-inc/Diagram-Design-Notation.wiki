[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# vsm.basic@1

Value stream mapping (machinery): process boxes with data rows, the VA/NVA timeline ladder strip, inventory triangles, push/pull and material arrows, electronic/manual information arrows, supermarket, kaizen burst and operator glyphs — simple generic glyphs only; detailed industry icon artwork is a separate excluded task.

graph projection Value stream map

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-vsm-basic-1)

## Primary palette

[`vsm.control`](DDN-reference-roles-vsm-control) [`vsm.customer`](DDN-reference-roles-vsm-customer) [`vsm.inventory`](DDN-reference-roles-vsm-inventory) [`vsm.kaizen`](DDN-reference-roles-vsm-kaizen) [`vsm.operator`](DDN-reference-roles-vsm-operator) [`vsm.process`](DDN-reference-roles-vsm-process) [`vsm.supermarket`](DDN-reference-roles-vsm-supermarket)

## Relationship roles

[`vsm.einfo`](DDN-reference-roles-relation-vsm-einfo) [`vsm.material`](DDN-reference-roles-relation-vsm-material) [`vsm.minfo`](DDN-reference-roles-relation-vsm-minfo) [`vsm.pull`](DDN-reference-roles-relation-vsm-pull) [`vsm.push`](DDN-reference-roles-relation-vsm-push)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `vsm.einfo` | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | Not allowed |
| `vsm.material` | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | Not allowed |
| `vsm.minfo` | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | Not allowed |
| `vsm.pull` | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | Not allowed |
| `vsm.push` | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | vsm.control, vsm.customer, vsm.inventory, vsm.kaizen, vsm.operator, vsm.process, vsm.supermarket | Not allowed |

## Profile verification

- Only process nodes carry VA/NVA durations; values are finite nonnegative numbers with declared units.

- Render the supplied timeline ladder strip, inventory and generic process/flow glyphs. No measured production simulation or detailed industry artwork is inferred.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "vsm.basic@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create process/inventory/customer/control; connect material/push/pull/information flow; enter supplied VA/NVA values.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- detailed VSM icon libraries

- cycle-time simulation

- VSM interchange formats

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/vsm-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

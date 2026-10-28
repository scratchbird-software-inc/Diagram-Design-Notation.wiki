[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# network.rack@1

Rack frames with declared 1U slot numbers; devices pinned bottom-up.

graph projection Rack elevation

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-network-rack-1)

## Primary palette

[`network.bus`](DDN-reference-roles-network-bus) [`network.rack`](DDN-reference-roles-network-rack) [`network.server`](DDN-reference-roles-network-server) [`network.switch`](DDN-reference-roles-network-switch)

## Relationship roles

[`network.attaches`](DDN-reference-roles-relation-network-attaches)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `network.attaches` | network.bus, network.rack, network.server, network.switch | network.bus, network.rack, network.server, network.switch | Not allowed |

## Profile verification

- Attachments terminate at a bus or a declared port under the registry contract.

- A semantic bus node is distinct from an unsupported arbitrary routing-geometry junction network.

- Rack slot declarations stay within the rack height and are unique in that rack.

- Slot data is verified; exact 1U engineering geometry, power, weight and thermal calculations are not supplied.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "network.rack@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create bus/device; add ports; connect attachments; reposition the topology.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- exact 1U geometric rendering

- weight/power/thermal planning

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/network-rack-1.html). Current contract: `ddn-next-1`, utility API 1.0.

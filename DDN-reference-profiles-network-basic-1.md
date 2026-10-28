[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# network.basic@1

Bus segment with declared attachments; switch/server kinds; original DDN glyphs.

graph projection Network/bus overview

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-network-basic-1)

## Primary palette

[`network.bus`](DDN-reference-roles-network-bus) [`network.server`](DDN-reference-roles-network-server) [`network.switch`](DDN-reference-roles-network-switch)

Additional context roles

[`network.rack`](DDN-reference-roles-network-rack) [`router`](DDN-reference-roles-router)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`network.attaches`](DDN-reference-roles-relation-network-attaches)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `network.attaches` | network.bus, network.rack, network.server, network.switch, router | network.bus, network.rack, network.server, network.switch, router | Not allowed |
| `assoc` | network.bus, network.rack, network.server, network.switch, router | network.bus, network.rack, network.server, network.switch, router | Allowed |

## Profile verification

- Attachments terminate at a bus or a declared port under the registry contract.

- A semantic bus node is distinct from an unsupported arbitrary routing-geometry junction network.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "network.basic@1"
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

- routing-geometry bus/junction networks (DDN046 remains)

- vendor icon sets

- auto-discovery/topology scanning

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/network-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

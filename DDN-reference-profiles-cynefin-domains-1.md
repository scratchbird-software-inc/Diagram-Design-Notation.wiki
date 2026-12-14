[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# cynefin.domains@1

Cynefin framework: four domains (clear, complicated, complex, chaotic) around a central confusion domain, with the cliff between clear and chaotic; items are placed in a domain. Display only: domains are authored, never assessed.

graph projection Cynefin framework

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-cynefin-domains-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object | object | Not allowed |

## Profile verification

- The canvas has five domains in the standard arrangement: complex top left, complicated top right, chaotic bottom left, clear bottom right and confusion in the centre. Each domain shows its name and its response pattern; the clear/chaotic boundary is drawn as the cliff.

- Items are placed in the domain named by x_cynefin.domain (clear, complicated, complex, chaotic or confusion) and arranged inside it in source order. An item without a domain is listed under the canvas and gives warning DDN-CYNEFIN-DOMAIN.

- assoc connectors are optional arrows showing movement between items or domains. Notes are drawn beside the canvas.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "cynefin.domains@1",
  "layout.routing": "straight"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create items and choose each item's domain.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- assessing which domain applies

- positions inside a domain

- older domain names (simple, obvious, disorder)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/cynefin-domains-1.html). Current contract: `ddn-next-1`, utility API 1.0.

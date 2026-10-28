[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# chen.basic@1

Entity rectangles; field-derived attribute ovals with key underlining; binary association diamonds.

chen projection Chen ER binary subset

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chen-basic-1)

## Primary palette

[`entity`](DDN-reference-roles-entity)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`ref`](DDN-reference-roles-relation-ref)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | entity | entity | Allowed |
| `ref` | entity | entity | Allowed |

## Profile verification

- Select entity definitions; attributes are generated from their fields and relationships from binary assoc/ref edges. Do not create chen.attribute/association as duplicate stored business objects.

- Keep field identity behind attribute ovals and relationship identity behind diamonds/spokes.

- Version 1 rejects n-ary metadata; key underlining does not imply a full physical schema.

- Only entity objects and object-level assoc/ref endpoints are rendered; field/port endpoints are rejected even though the base native relation role permits members.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "chen",
  "projection.profile": "chen.basic@1"
}
```

## Projection properties

`kind, profile, width, height`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create or select entity; edit its fields; connect a binary relationship; inspect the source identity of generated attribute and relationship marks.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- weak entities

- n-ary association model

- multivalued/derived attributes

- faithful all-Chen conformance

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/chen-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# chen.binary@2

Composite, derived/multivalued attributes, keys and partial keys, weak entities and identifying binary associations; min/max participant annotations.

chen projection Binary Chen ER

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chen-binary-2)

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

- Composite attributes use real nested fields. Derived, multivalued, key and partial-key adornments stay independent; keys cannot be derived/multivalued.

- A weak entity names a selected owner, has a partial key and exactly one identifying association; owner dependencies are acyclic.

- Both participant ends declare min/max bounds; identifying relations name their owner and weak entity.

- N-ary relationships remain rejected instead of being flattened.

- Only entity objects and object-level assoc/ref endpoints are rendered; field/port endpoints are rejected even though the base native relation role permits members.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "chen",
  "projection.profile": "chen.binary@2"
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

- n-ary relationships

- lossless external format interchange

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/chen-binary-2.html). Current contract: `ddn-next-1`, utility API 1.0.

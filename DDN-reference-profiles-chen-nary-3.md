[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# chen.nary@3

chen.binary@2 plus n-ary associations: one diamond per relationship with one labelled spoke per participant end; min/max (or role/multiplicity) annotations at every end.

chen projection Chen ER with n-ary relationships

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chen-nary-3)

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

- Select entity definitions; attributes are generated from their fields and associations from source relations, including explicit n-ary assoc. Generated chen.entity/attribute/association marks are occurrences, not duplicate stored business objects.

- Keep field identity behind attribute ovals and relationship identity behind diamonds/spokes.

- Composite attributes use real nested fields. Derived, multivalued, key and partial-key adornments stay independent; keys cannot be derived/multivalued.

- A weak entity names a selected owner, has a partial key and exactly one identifying association; owner dependencies are acyclic.

- Both participant ends declare min/max bounds; identifying relations name their owner and weak entity.

- N-ary assoc adds one to six extra distinct selected entity ends beyond the binary anchors; each end retains role/multiplicity or bounds.

- Render one diamond with a labelled spoke for every participant. This version replaces the inherited binary-only rejection for n-ary assoc; ref remains binary.

- Only entity objects and object-level assoc/ref endpoints are rendered; field/port endpoints are rejected even though the base native relation role permits members.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "chen",
  "projection.profile": "chen.nary@3"
}
```

## Projection properties

`kind, profile, width, height`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create or select entity; edit its fields; connect a binary relationship; inspect the source identity of generated attribute and relationship marks.

- Add/remove/reorder extra participant ends on an association; edit the role and multiplicity of each end while retaining one relationship identity.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- lossless external format interchange

- n-ary relationship semantics beyond visual association

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/chen-nary-3.html). Current contract: `ddn-next-1`, utility API 1.0.

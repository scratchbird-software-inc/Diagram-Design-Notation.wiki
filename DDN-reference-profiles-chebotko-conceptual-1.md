[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# chebotko.conceptual@1

Chebotko conceptual data model for query-driven Cassandra and YCQL design: entity types, key attributes (underlined), attribute ovals and relationship diamonds with explicit cardinality; drawn in Chen-style ER as Chebotko publishes it.

chen projection Chebotko conceptual data model

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chebotko-conceptual-1)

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

- Entity types, attribute ovals and relationship diamonds are generated from the selected native entity definitions and their binary relations; no duplicate stored business objects.

- Every relationship declares cardinality at both ends (one or many); this is the Chebotko 1:1, 1:N or M:N annotation and carries no physical key or ordering meaning.

- Key attributes are underlined. A conceptual key never implies a partition or clustering key; those belong to the logical profile.

- No table, query or workflow content appears here; queries belong to the workflow profile and tables to the logical profile.

- Placement (rendering-chebotko-conceptual.md): the entities stand in one row on a common centre line, ordered so that related entities are neighbours; a relationship between two neighbours is a diamond between them, every other relationship is a diamond above the row on its own level, joined to the top of each of its entities, so that no link passes through an entity. The max of a cardinality is a count or the text many; the language reads many written bare and many written in quotes as the same text, and any other text is an error.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "chen",
  "projection.profile": "chebotko.conceptual@1"
}
```

## Projection properties

`kind, profile, width, height`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create or select an entity type; edit its attributes and mark key attributes; connect a binary relationship and set the cardinality at each end.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- workflow and query nodes

- physical or logical table content

- n-ary relationships

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/chebotko-conceptual-1.html). Current contract: `ddn-next-1`, utility API 1.0.

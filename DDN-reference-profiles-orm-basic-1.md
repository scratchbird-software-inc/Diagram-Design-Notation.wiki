[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# orm.basic@1

ORM 2 (ISO/IEC 19507) notation: entity types (solid ellipses), value types (dashed ellipses), fact types as role-box predicate rows with uniqueness bars and mandatory dots, n-ary predicates, subset/equality/exclusion constraint arcs, value constraints, objectification, derivation text. No projection beyond graph.

graph projection ORM 2 object-role model

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-orm-basic-1)

## Primary palette

[`orm.entitytype`](DDN-reference-roles-orm-entitytype) [`orm.facttype`](DDN-reference-roles-orm-facttype) [`orm.valuetype`](DDN-reference-roles-orm-valuetype)

## Relationship roles

[`orm.equality`](DDN-reference-roles-relation-orm-equality) [`orm.exclusion`](DDN-reference-roles-relation-orm-exclusion) [`orm.plays`](DDN-reference-roles-relation-orm-plays) [`orm.subset`](DDN-reference-roles-relation-orm-subset)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `orm.equality` | orm.facttype | orm.facttype | Not allowed |
| `orm.exclusion` | orm.facttype | orm.facttype | Not allowed |
| `orm.plays` | orm.facttype | orm.entitytype, orm.valuetype | Not allowed |
| `orm.subset` | orm.entitytype, orm.facttype | orm.entitytype, orm.facttype | Not allowed |

## Profile verification

- Fact types contain at least one role field; roles link to entity/value players under exact member-endpoint restrictions.

- Uniqueness bars and mandatory dots come from declared role metadata.

- Keep subset/equality/exclusion, value lists, objectification and derivation text as distinct assertions; no general formal constraint proof or schema generation.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "orm.basic@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create entity/value/fact type; add ordered role fields; connect players; edit role constraints and objectification/derivation labels.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- ORM2 XMI interchange

- constraint formal verification

- model-to-schema mapping

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/orm-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

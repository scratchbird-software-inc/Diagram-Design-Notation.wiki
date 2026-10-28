[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# concept.map@1

Concept-family nodes joined by explicitly labelled structural links; labels are mandatory, not inferred.

graph projection Concept map

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-concept-map-1)

## Primary palette

[`domain`](DDN-reference-roles-domain) [`entity`](DDN-reference-roles-entity) [`object`](DDN-reference-roles-object) [`term`](DDN-reference-roles-term)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc) [`ref`](DDN-reference-roles-relation-ref)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | domain, entity, object, term | domain, entity, object, term | Allowed |
| `ref` | domain, entity, object, term | domain, entity, object, term | Allowed |

## Profile verification

- Every relationship has an explicit author-written meaning label; the verb default is insufficient.

- Cycles and multiple connections are legal; no tree constraint or inferred ontology is added.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "concept.map@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create concept and labelled relation; reposition freely; inspect shared definitions.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- label inference from endpoints

- automatic layout to ontology standards

- OWL/RDF export

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/concept-map-1.html). Current contract: `ddn-next-1`, utility API 1.0.

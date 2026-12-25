[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# lineage.dataset@1

Dataset lineage: a picture of where data came from. Datasets are boxes; an arrow runs from an upstream dataset to the dataset derived from it, labelled with what was done. Every link is something the author wrote, with where the claim comes from, when it was recorded and how sure it is (declared, observed or inferred). Nothing is inferred from SQL or tools.

graph projection Dataset lineage

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-lineage-dataset-1)

## Primary palette

[`dataset`](DDN-reference-roles-dataset)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`derives`](DDN-reference-roles-relation-derives)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `derives` | dataset | dataset | Allowed |

## Profile verification

- Each dataset is an element with the role dataset. It may set x_lineage.version (text), x_lineage.kind (source, derived or output; derived when absent) and x_lineage.owner (text). A dataset that is written with no links at all is the warning DDN-LINEAGE-ORPHAN.

- Each link is a connect between two datasets with the relation role derives; it runs from the upstream (original) dataset to the downstream (derived) one. It may set x_lineage.transform (what was done), x_lineage.source (where the claim comes from), x_lineage.extracted (the day it was recorded, YYYY-MM-DD) and x_lineage.confidence (declared, observed or inferred). The confidence is never defaulted.

- A dataset derived from itself, directly or through others, is the error DDN-LINEAGE-CYCLE. A link with no confidence is the warning DDN-LINEAGE-CONFIDENCE while drafting and an error in a review. An extracted that is not a real day (YYYY-MM-DD) is the error DDN-LINEAGE-DATE.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "lineage.dataset@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create datasets and set each one's version, kind and owner; connect an upstream dataset to the dataset derived from it and set the link's transform, source, extracted day and confidence.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- field and column level lineage (datasets and dataset links only in this version)

- job and run lineage (C091)

- provenance graphs (C092)

- OpenLineage import

- lineage inference from SQL or tools

- freshness and staleness judgement

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/lineage-dataset-1.html). Current contract: `ddn-next-1`, utility API 1.0.

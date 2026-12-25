[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# chebotko.logical@1

Chebotko logical data model for Cassandra and YCQL: query-driven tables whose columns are marked K (partition key), C with up or down (clustering key and sort direction), S (static) or collection, each table serving one or more named queries.

graph projection Chebotko logical data model

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chebotko-logical-1)

## Primary palette

[`table`](DDN-reference-roles-table)

## Relationship roles

[`ref`](DDN-reference-roles-relation-ref)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `ref` | table | table | Not allowed |

## Profile verification

- Each table declares at least one partition-key column (key partition); the partition key identifies where rows live and is never nullable.

- Clustering columns (key clustering) follow the partition key and may carry a sort direction (asc or desc); an absent direction is shown as ascending.

- A static column (member static) must not be a partition or clustering key and requires the table to have at least one clustering column.

- Collection columns are shown by their declared type (list, set or map) and are never key columns.

- Each table names the queries it serves in its metadata x_chebotko.queries, a list of texts exactly as the author wrote them (no query language is read or checked); every query is drawn on the table card under the heading QUERIES; a table with no query is reported as incomplete in review (DDN-PROFILE-INCOMPLETE, a warning, only in a review).

- The table card is as wide as its widest name: type text plus the marker cell (the cell is as wide as its text, at least 44), the card is as high as its rows and queries, and the view is at least as wide as its title (rendering-chebotko-logical.md).

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "chebotko.logical@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create a table; add columns and mark partition, clustering, static or collection roles; set clustering sort direction; name the queries the table serves (x_chebotko.queries).

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- workflow or query nodes

- physical settings (keyspace, replication, compaction)

- cross-table foreign keys

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/chebotko-logical-1.html). Current contract: `ddn-next-1`, utility API 1.0.

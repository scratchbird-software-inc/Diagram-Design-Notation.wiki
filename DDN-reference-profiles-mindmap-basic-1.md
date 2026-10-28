[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# mindmap.basic@1

One central topic with an acyclic single-parent tree, horizontal curved branches and optional typed links to external context. Root branches may grow left or right; descendants grow away from their incoming side.

graph projection Mind map

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-mindmap-basic-1)

## Primary palette

[`domain`](DDN-reference-roles-domain) [`entity`](DDN-reference-roles-entity) [`object`](DDN-reference-roles-object) [`term`](DDN-reference-roles-term)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | domain, entity, object, term | domain, entity, object, term | Allowed |

## Profile verification

- Selected domain/entity/object/term definitions are topics. A link between two selected topics is internal; exactly one selected topic is an external link. Foreign context must be directly linked to a topic.

- Internal links are assoc only. Require one topic root and no internal cycles. A topic may have at most one incoming selected relationship in total, including external links and duplicate links from the same parent. Explicit root must be the actual topic root.

- Incoming and outgoing internal branches use opposite horizontal sides; the centre may have outgoing branches on both sides. Topic attachments never use top or bottom except a single incoming external link to the centre, which may attach at its top or bottom. Distinct attachments are evenly spaced along each occupied side.

- Internal curves avoid crossings in automatic tree placement and have no relation types, names, numbers or legend entries. Only external relationships can create a legend.

- The existing relation appearance route.source_side east/west can choose a root branch side. Omission alternates root branches; descendants continue outward.

- Selected topics in the designer expose equally spaced circular add-left/add-right/delete/edit-name/note controls below the body. Add-left is available at the root or with incoming on the right; add-right is available at the root or with incoming on the left. The viewer and exports omit editing controls.

- External links use existing native DDN role/endpoint contracts, retain applicable labels/legend entries and do not affect internal topic root or cycle counts. Incoming external links still count toward the single-incoming-relation limit.

- Incompatible authored pins/routes are diagnosed when attachment and noncrossing constraints cannot be satisfied. Top/bottom is permitted only on the target of an incoming external link to the unique internal root.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "mindmap.basic@1",
  "layout.algorithm": "mindmap"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create a central topic; add one linked child to an allowed side atomically; edit name; add/edit/delete a note; delete with existing dependency rules; preserve source authorization and undo/redo.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- free-floating secondary roots

- cross-links between branches

- node images/icons

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/mindmap-basic-1.html). Current contract: `ddn-next-1`, utility API 1.0.

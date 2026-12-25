[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# dod.sheet@1

Definition of Done sheet: a versioned list of done criteria and, for one increment, the evidence recorded against each criterion, as the author wrote it down. A header band carries the Definition of Done version and the increment label as written; three columns, "Scope", "Criteria" and "Evidence", list their entries in the order written as cards. A criterion card shows the author's own tick or open box when the author wrote checked, a link from an evidence item or a scope item to the criterion it supports or is checked against is drawn as a plain line between the two cards, and a caption gives "s scope items, c criteria (k checked), e evidence". It records which criteria the author says were checked and what evidence they cite: a checked box is never treated as independently verified product quality, and the sheet never decides that the increment is done, so it has no percentage, no pass or fail and no done flag.

graph projection Definition of Done

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-dod-sheet-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object | object | Allowed |

## Profile verification

- The view option version (text) is the version of the Definition of Done, drawn in the header band exactly as written, for example "3.2", and is never computed. The view option increment (text, optional) is a label for the increment, drawn at the right of the header band exactly as written, for example "Release 12", and is never computed. There is no other view option.

- Each entry is an element with the role object and x_dod.kind: scope (an item that is part of the increment), criterion (one done criterion) or evidence (what was recorded against a criterion). x_dod.note (text) is drawn in small type. On a criterion, x_dod.checked is yes or no, the author's own claim, drawn as a tick in a box or an open box; no checked means no mark. On an evidence item, x_dod.source (text, for example a link or a test name) is drawn exactly as written and never followed. Nothing is inferred or computed. An entry with no kind, or with a kind that is none of the three, is drawn in an extra column "Unsorted" after the three.

- A link is a connect with the relation role assoc, written from an evidence item to the criterion it supports, or from a scope item to the criterion it is checked against. assoc is used, as in the retrospective, review and daily profiles, because it is a plain line that points nowhere: the sheet records what the author wrote and claims no cause and no flow. A link from a criterion to evidence or scope (or any other pair or direction) is not allowed. The columns list their entries in the order written; the only derived value is the caption "s scope items, c criteria (k checked), e evidence", where k counts the criteria whose checked is yes as written.

- A missing version is the warning DDN-DOD-VERSION while drafting and an error in a review. A missing x_dod.kind is the warning DDN-DOD-KIND while drafting and an error in a review; a kind that is not scope, criterion or evidence is always the error DDN-DOD-KIND. A checked on an entry that is not a criterion, or a checked other than yes or no, is the warning DDN-DOD-CHECKED. A link that is not evidence to criterion or scope to criterion is the error DDN-DOD-LINK. A criterion marked checked yes that has no evidence linked to it is the warning DDN-DOD-EVIDENCE (checked without recorded evidence). A sheet with no criterion at all is the warning DDN-DOD-CRITERIA. Nothing computes whether the increment is done. Not in version 1: independent verification, a done or release verdict, percentages, versioned differences between Definition of Done versions, several increments on one page, enforcement.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "dod.sheet@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the scope, criterion and evidence entries and set each one's kind and note; on a criterion set checked; on an evidence item set the source; connect an evidence item or a scope item to a criterion; set the view's version and increment label.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- independent verification of any criterion

- a done or release verdict

- percentages or pass and fail

- versioned differences between Definition of Done versions

- several increments on one page

- enforcement

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/dod-sheet-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# cte.map@1

Control-to-evidence map (initial pack): one record of the controls (or claims) an organisation says it meets, the pieces of evidence it holds and which evidence is offered for which control. A header band holds the name of the map, its scope and a note. Two columns stand under it: the controls stacked on the left and the evidence items stacked on the right, each a card (the id and title in bold, then labelled lines for the fields written; a control card also carries the review word as a chip with a coloured outline and dot). A mapping is a straight arrow from a control card to an evidence item, read "is evidenced by", with a small number badge; a numbered list under the caption gives each mapping as "n. control evidenced by evidence (coverage)". A caption gives "c controls, e evidence items, m mappings" and the review counts. It records what the author wrote: it never certifies compliance, never says that evidence is sufficient, never treats one mapping as proof that two controls or frameworks are equivalent and never evaluates the evidence itself.

graph projection Control-to-evidence map

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-cte-map-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`sysml.trace`](DDN-reference-roles-relation-sysml-trace)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.trace` | object | object | Allowed |

## Profile verification

- The view options (all text) are cte_map (the name of the map as written; required), cte_scope (the system or period covered, as written; optional) and cte_note (optional). All three are prefixed so that they cannot be mistaken for another profile's options (scale and others are used elsewhere). A control is an element with the role object and x_cte.kind control (a missing kind is accepted as control): the title is the control or claim statement; x_cte.id is the identifier as written (for example AC-2; never validated or matched to any framework), x_cte.version, x_cte.scope and x_cte.owner (the responsible role) are text as written, x_cte.review is one of the fixed lowercase words draft, in review, reviewed, rejected (missing is allowed and drawn blank) and x_cte.note is an optional note. An evidence item is an element with the role object and x_cte.kind evidence: the title is the name of the evidence; x_cte.id, x_cte.version, x_cte.date (never parsed), x_cte.source (where it is kept), x_cte.owner and x_cte.note are text as written. Elements with the role note stand to the right.

- A mapping is a connect with the relation role sysml.trace written from a CONTROL to an EVIDENCE item, and is read "the control is evidenced by the evidence item" (the arrow points at the evidence). The optional x_cte.coverage on the mapping is text as written (for example partial: staging only); it is drawn in the list under the diagram and never interpreted. Mappings are processed in the order written and numbered 1, 2, 3 in that order; a mapping that is not from a control to an evidence item, or that joins an element to itself, is not drawn and not counted (DDN-CTE-LINK); a mapping written twice is drawn and counted once. Under the header band the two columns are headed Controls and Evidence; the cards stand in the order written. Lines run from the right edge of a control card to the left edge of an evidence card and may cross; the number on each line and the numbered list tell the mappings apart. Every card and row grows to hold every word.

- The only derived values are the badge numbers and the caption "c controls, e evidence items, m mappings" followed, when at least one control has a review word, by "r reviewed, i in review, d draft, x rejected" (a count of zero is left out; the singular control, evidence item and mapping for 1). There is no score, percentage, coverage claim or complete statement, and no diagnostic about the number of controls or evidence items or about coverage of any framework.

- DDN-CTE-MAP: no cte_map is a warning while drafting and an error in a review. DDN-CTE-KIND (error): an unknown x_cte.kind. DDN-CTE-REVIEW (error): a review word that is not draft, in review, reviewed or rejected (a missing word is allowed). DDN-CTE-LINK (error): a mapping from an element that is not a control, to an element that is not an evidence item, or from an element to itself. DDN-CTE-UNMAPPED (warning): a control with no evidence (control without evidence; the warning is only about the record, never a compliance statement). DDN-CTE-UNUSED (warning): an evidence item mapped to no control. DDN-CTE-REVIEWED (warning): a control with review reviewed and no evidence (reviewed without evidence). DDN-CTE-DUPLICATE (warning): two controls or two evidence items with the same id text (ignoring capital letters and extra spaces), or the same mapping written twice. DDN-CTE-EMPTY (warning): no controls. Not in version 1: certification, legal sufficiency claims, equivalence mapping between frameworks (a mapping is only control to evidence in one record), evidence storage or hashing, collection automation, freshness or expiry calculation, scoring, approvals as authority.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "cte.map@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the map name in the view as cte_map (and cte_scope and cte_note if they apply); create one object for each control (x_cte.kind control, with id, version, scope, owner and review) and one object for each evidence item (x_cte.kind evidence, with id, version, date, source and owner), in the order you want them shown; connect each control to the evidence offered for it with a sysml.trace relation (and x_cte.coverage if you want to say how much it covers).

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- certification

- legal sufficiency claims

- equivalence mapping between frameworks (a mapping is only control to evidence in one record)

- evidence storage or hashing

- collection automation

- freshness or expiry calculation

- scoring

- approvals as authority

- claiming that a control is met, that evidence is sufficient or that the map is complete

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/cte-map-1.html). Current contract: `ddn-next-1`, utility API 1.0.

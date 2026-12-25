[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# tm.model@1

Threat model (initial pack): the assets, the data flows between them, the trust boundaries they sit inside, the threats the author found under a checklist the author names, the mitigations and the evidence that the model was reviewed. A header band holds the title, the checklist, the scope and the review as written. Assets are rounded boxes at the positions the author gave them, trust boundaries are dashed rounded regions drawn around the assets written inside them, data flows are arrows with their name, data and protocol written on the line, and a flow that crosses a boundary carries a small bar across the line for each boundary it crosses. Each threat is numbered in the order written and shown as a small numbered badge on its target, and a table under the diagram lists every threat with its category, target, status, mitigations and evidence. A caption gives "a assets, f flows, b boundaries, t threats: o open, m mitigated, c accepted, x transferred". It records what the author wrote: it never discovers threats, never says that a system is secure or that a checklist is covered, and never scores or ranks risk.

graph projection Threat model

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-tm-model-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | container, object | container, object | Allowed |

## Profile verification

- The view options (all text) are tm_checklist (the name of the checklist the author used, for example STRIDE, exactly as written; required), tm_scope (optional, what the model covers) and tm_review (optional: who reviewed the model and when, never read as a date or a name, drawn as "Review: " and the text). All three are prefixed because scope and review are also used elsewhere; the profile never supplies, expands or checks a checklist. The elements are: an asset (role object, x_tm.kind asset, or no kind: the title is the asset name, with an optional x_tm.type, free text such as process, store or external, drawn as written under the name, and an optional x_tm.note); a trust boundary (role container, x_tm.kind boundary, or no kind: the title is the boundary name; the assets and boundaries written INSIDE the container are inside the boundary); a data flow (a connect with the relation role assoc between two assets, x_tm.kind flow, or no kind, with x_tm.name, x_tm.data and x_tm.protocol, all optional text); and a threat (role object, x_tm.kind threat: the title is the threat statement, with x_tm.category, x_tm.target, x_tm.status, x_tm.mitigations, x_tm.evidence and an optional x_tm.note). assoc is used because it is a plain line that claims nothing: the arrowhead and the crossing marks are drawn by this profile. Elements with the role note stand to the right.

- Assets stand at the positions and sizes the author gave them (position.x, position.y: the top-left corner; size.width, size.height; 140 by 56 when not written), as in the spaghetti diagram; the profile adds no placement of its own. An asset with no position is drawn in a row under the diagram so that it is still seen. A boundary is drawn as a dashed rounded region around the drawn boxes of the assets and boundaries written inside it (20 units of padding, the boundary name at the top left), so a boundary has no position of its own; a boundary written inside a boundary is drawn inside it (two levels are allowed). An asset with no position is not inside any drawn region: it stands in the row and a line under the diagram says which boundary it was written in. A boundary with nothing placed inside it stands in the same row as a small empty region. A threat is never drawn in the body of the diagram.

- A flow is an arrow from the facing edge of its first asset to the facing edge of its second, with its name written on the line (data and protocol in a smaller line under the name, data first, a vertical bar between them when both are written). Flows between the same two assets, in either direction, are drawn side by side, 20 units apart (three or more: as far apart as the tallest of their labels plus 20). A flow crosses a boundary when exactly one of its two assets is inside that boundary (inside means written inside it, at any depth); it carries one small bar across the line for each boundary it crosses, placed where the line meets the border of that boundary. The bar is only a mark: nothing is concluded from it, and no flow is called safe or unsafe. Flow kept: both ends are different assets.

- A threat is numbered 1, 2, 3 in the order written, whether or not it can be matched. Its target (required text) is compared with the title of every asset, every boundary and the x_tm.name of every flow, ignoring capital letters and spaces at both ends of the text (only those); a threat shows one small numbered badge on every target it matches (a target that matches two things gives two badges), side by side. Badges stand along the top edge of an asset or boundary, from the left of an asset and from the right of a boundary, and along the line of a flow near its first end. The status is one of the lowercase words open, mitigated, accepted, transferred; the category is the author's word, shown as written and never checked against any list; the mitigations are split at every semicolon and drawn one per line. The table under the diagram has the columns No., Threat, Category, Target, Status, Mitigations, Evidence; rows grow so that nothing is truncated. Notes of assets and threats and everything that has no place in the picture are drawn as written under the table.

- The only derived values are the threat numbers, the number of badges on each target and the caption "a assets, f flows, b boundaries, t threats: o open, m mitigated, c accepted, x transferred" (a count of zero is left out, singular forms for 1, a threat with a missing or unknown status is in the threat count only). There is no risk score, no coverage statement and no judgement of what is unmitigated beyond the status word the author wrote.

- DDN-TM-CHECKLIST: no tm_checklist is a warning while drafting and an error in a review. DDN-TM-KIND (error): an unknown x_tm.kind. DDN-TM-STATUS: an unknown status word (or the right word in other capitals) is an error; a missing status is a warning while drafting and an error in a review. DDN-TM-TARGET: a threat with no target, or a target that matches no asset, boundary or flow name, is an error; a target that matches more than one is a warning. DDN-TM-FLOW (error): a flow whose end is not an asset, or a flow from an asset to itself (it is not drawn and not counted). DDN-TM-MITIGATION (warning): a mitigated threat with no mitigations. DDN-TM-EVIDENCE (warning): a mitigated or accepted threat with no evidence. DDN-TM-NEST (error): a boundary inside a boundary inside a boundary, a threat inside a container, a flow inside a container, or anything inside an asset or a threat. DDN-TM-DUPLICATE (warning): two assets with the same title, two flows with the same name, or the same threat statement twice (compared ignoring capital letters and extra spaces). DDN-TM-EMPTY (warning): no asset; assets with no threats are not reported, because the model may be in progress. There is deliberately no diagnostic about the number of threats or about coverage. Not in version 1: threat discovery or enumeration, risk scoring or ranking, attack trees (the fault tree profile covers a related need), automated penetration testing, vulnerability databases, a built-in STRIDE or any other checklist, compliance claims, data-classification levels.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "tm.model@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the checklist name in the view as tm_checklist (and tm_scope and tm_review if they apply); create one object for each asset with its position, and one container for each trust boundary with the assets inside it; connect the assets with the flows (name, data, protocol); then create one object for each threat (kind threat) with its category, target, status, mitigations and evidence.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- threat discovery or enumeration

- risk scoring or ranking

- attack trees

- automated penetration testing

- vulnerability databases

- a built-in STRIDE or any other checklist

- compliance claims

- data-classification levels

- claiming complete vulnerability coverage or that a system is secure

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/tm-model-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# ost.tree@1

Opportunity solution tree: one desired outcome at the top; under it the opportunities (needs, pain points or desires the author has identified, with sub-opportunities allowed); under each opportunity the candidate solutions; under each solution the assumptions that must hold; and under each assumption the tests the author plans or has run. Each opportunity may carry the source the author wrote and an evidence mark: customer (the author states it was observed from customers directly, drawn with a solid outline) or inferred (the author states it is inferred or machine suggested, drawn dashed). A test shows its status and its result text as written. A caption gives "o opportunities, s solutions, a assumptions, t tests (d done)". It records what the author wrote and where each opportunity came from: it never treats an opportunity as a validated customer fact merely because it is drawn, never reports a test result as proof, and never scores, ranks or prioritises anything.

graph projection Opportunity solution tree

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-ost-tree-1)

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

- There are no view options. Each node is an element with the role object and x_ost.kind: outcome (the one desired outcome at the top), opportunity (a need, pain point or desire the author has identified), solution (a candidate solution), assumption (something that must hold for the solution to work) or test (a test the author plans or has run). x_ost.owner (text as written) and x_ost.note (text) may be set on any node. An opportunity may set x_ost.source (free text as written, for example "interview 4", "support tickets" or "AI summary of reviews") and x_ost.evidence: customer (the author states it was observed from customers directly) or inferred (the author states it is inferred or machine suggested); with no evidence word no mark is drawn. A test may set x_ost.status (planned, running or done) and x_ost.result (free text as written, shown as written and never judged). A node with no kind, or an unknown kind, is drawn plain with no kind name. Elements with the role note stand to the right.

- A link is a connect with the relation role assoc, written from the parent to the child: outcome to opportunity, opportunity to opportunity (a sub-opportunity), opportunity to solution, solution to assumption, assumption to test. assoc is used (as in the five whys, PDPC and OKR trees) because it is a plain line that points nowhere: the tree records what the author wrote and claims no cause. The tree is drawn top to bottom with the outcome at the top, one row for each step down, the children of a node in the order their links are written, each parent centred over its children.

- The derived values are the counts of the caption "o opportunities, s solutions, a assumptions, t tests (d done)" (d is the number of tests whose status is done). There is no score, no ranking, no prioritisation, no count of evidence and no pass or fail. Every authored text (titles, owners, notes, sources, evidence words, statuses and results) is drawn: a card grows to hold it.

- DDN-OST-KIND: an unknown kind is always an error; a missing kind is a warning while drafting and an error in a review. DDN-OST-OUTCOME: not exactly one outcome is a warning while drafting and an error in a review. DDN-OST-PARENT (error): a node under a wrong kind of parent (an opportunity under anything but the outcome or an opportunity, a solution under anything but an opportunity, an assumption under anything but a solution, a test under anything but an assumption, an outcome under anything) or with two parents. DDN-OST-CYCLE (error): the links go round in a circle. DDN-OST-EVIDENCE (warning): an evidence word other than customer or inferred, or evidence on a node that is not an opportunity. DDN-OST-SOURCE (warning): an opportunity with evidence customer and no source, a claimed customer evidence without a recorded source. DDN-OST-STATUS (warning): a status on a node that is not a test, or a status other than planned, running or done. DDN-OST-UNTESTED (warning): an assumption with no test. DDN-OST-ORPHAN (warning): a node with no parent that is not the outcome. There is deliberately no diagnostic about how many opportunities or solutions there are and no rule that test results must pass. Not in version 1: scoring or ranking opportunities, judging a test as passed or failed, confidence ratings, several outcomes on one page, links between branches.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "ost.tree@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the outcome, opportunities, solutions, assumptions and tests and set each one's kind and owner; connect each node to the node above it; on an opportunity set source and evidence; on a test set status and result.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- scoring or ranking opportunities

- judging a test as passed or failed

- confidence ratings

- several outcomes on one page

- links between branches

- treating an opportunity as a validated customer fact because it is drawn

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/ost-tree-1.html). Current contract: `ddn-next-1`, utility API 1.0.

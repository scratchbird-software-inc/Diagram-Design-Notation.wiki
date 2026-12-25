[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sup.record@1

Supplier collaboration (initial pack): a record shared between a buyer and a supplier of the commitments each side made, the issues raised against them, the handoffs between the two, the performance evidence the author attaches and which side has confirmed each entry, all as the two sides wrote them. A header band holds the name and period of the record, the two parties as two labelled boxes (Buyer and Supplier) and a note. Three sections follow in the order Commitments, Issues and Handoffs, each a table with its own columns (No. as C1, I1 or H1, the entry, the parties, the due date or time as written, the status chip, the Concerns match, the evidence and the Confirmed cell with two small boxes B and S, each ticked when that side confirmed). A section with no entries says none written. A caption gives the counts and how many entries are confirmed by both. The record only writes down what was written: nothing in DDN executes or interprets a contract, handles payments, qualifies, scores or ranks a supplier, or does date arithmetic or says that anything is late; a confirmation is only a written record that a side said it agrees.

graph projection Supplier collaboration

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sup-record-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are sup_record (text: the name and period of the record exactly as written; required), sup_buyer and sup_supplier (text: the two party names exactly as written; both required) and sup_note (text; optional). All four are prefixed so that they cannot be mistaken for another profile's options. An entry is an element with the role object and x_sup.kind commitment, issue or handoff; the three kinds are drawn in three sections (Commitments, Issues, Handoffs) in the order written within each section. Its title is the commitment, the issue or what was handed over. x_sup.id is text as written. A commitment has x_sup.party (who made it), x_sup.due (text as written, never parsed) and x_sup.status (one of the fixed lowercase words open, delivered, accepted, disputed). An issue has x_sup.raised (who raised it), x_sup.commitment (the id of a commitment it concerns) and x_sup.status (open, resolved, withdrawn). A handoff has x_sup.from and x_sup.to (parties), x_sup.time (text as written, never parsed) and x_sup.commitment. Every kind may have x_sup.evidence (the performance evidence as written), x_sup.agreed (one of both, buyer, supplier, none: which side has confirmed the entry, as a record) and x_sup.note. A party text (party, raised, from, to) matches sup_buyer or sup_supplier when the two texts are equal ignoring capital letters and spaces at both ends; a commitment text matches the first commitment with the same id text in the same way. The entries are numbered within their kind in the order written: C1, C2, ..., I1, I2, ..., H1, H2, .... The Concerns cell of an issue or handoff holds the number and id of the matched commitment (C2 followed by its id) or, when nothing matches, the text as written. The Confirmed cell shows two small boxes labelled B and S; the first is ticked when agreed is both or buyer and the second when agreed is both or supplier, followed by the word as written. A tick is only a written record that a side said it agrees. The caption is c commitments, i issues, h handoffs, a colon, one count for each commitment status in the order open, delivered, accepted, disputed and then one for each issue status written issue open, issue resolved, issue withdrawn (each written as the name and the count, zero counts left out), then k confirmed by both (k counts the entries whose agreed is both). There is no percentage, no on-time rate, no supplier score and no verdict. Every authored text is drawn; nothing is cut. An element with no kind or an unknown kind is listed under a last heading.

- DDN-SUP-RECORD: no sup_record, or a missing sup_buyer or sup_supplier, is a warning while drafting and an error in a review. DDN-SUP-KIND: an unknown kind is an error; a missing kind is a warning while drafting and an error in a review. DDN-SUP-STATUS (error): a status word that is not one of the fixed words for the kind of the entry. DDN-SUP-AGREED (error): an agreed word that is not both, buyer, supplier or none. DDN-SUP-PARTY (warning): a party, raised, from or to text that matches neither party; a handoff whose from equals its to ignoring capital letters and spaces at both ends. DDN-SUP-COMMITMENT (warning): an issue or handoff whose commitment text matches no commitment id (the text is drawn as written). DDN-SUP-DISPUTED (warning): a commitment with status disputed and agreed both (disputed but confirmed by both). DDN-SUP-EVIDENCE (warning): a commitment with status delivered or accepted and no evidence. DDN-SUP-DUPLICATE (warning): two commitments with the same id text, or two issues with the same id text. DDN-SUP-EMPTY (warning): no commitment, issue or handoff. No diagnostic is made about the number of entries, about lateness or about performance. Not in version 1: contract terms, payments, penalties, supplier qualification or scoring, delivery date arithmetic or lateness, approvals as authority, closed-space access control or the shared review mechanism itself (the record only carries the author's own agreed words), links to purchase orders.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sup.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name and period of the record in the view as sup_record, the two party names as sup_buyer and sup_supplier (and sup_note if it applies); create one object for each commitment, issue or handoff in the order you want it shown, with its kind, id, parties, due or time, status, evidence and agreed word.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- contract terms

- payments

- penalties

- supplier qualification or scoring

- delivery date arithmetic or lateness

- approvals as authority

- closed-space access control and the shared review mechanism

- links to purchase orders

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sup-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

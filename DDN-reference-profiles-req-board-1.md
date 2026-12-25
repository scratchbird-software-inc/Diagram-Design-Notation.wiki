[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# req.board@1

Request management (initial pack): a service request record. Each request has who asked, who owns it, the information that is required, which of that information has been provided, how far it has progressed along the stages the author names, and the evidence that it was fulfilled. A header band holds the name of the record, the ladder of the author's stage names from first to last, and a note as written. One table follows with the columns No., Request (the identifier and the request as written), Requester, Owner, Information (each required item on its own line with a small box before it: filled with a tick when the item has been provided, empty otherwise; a provided item that matches no required item stands after the others with a filled box and the words (not in needs); under them the tally p of n), Progress (the stage name and a strip of boxes up to and including the stage) and Evidence. A caption gives the number of requests and one count for each stage in the author's order. It records what the author wrote: it never provisions or fulfils anything, never defines a service catalogue, never decides that a request is complete and never measures a service level.

graph projection Request management

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-req-board-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are req_board (the name of the record exactly as written; required), req_stages (the author's stage names from first to last, separated by semicolons; required; at least two different names; the last name is the fulfilled stage) and req_note (optional). All three are prefixed so that they cannot be mistaken for another profile's options (scale and others are used elsewhere). A request is an element with the role object and x_req.kind request (a missing kind is accepted; any other word is an error). The title of the element is the request as written. x_req.id, x_req.requester, x_req.owner and x_req.evidence are text as written and never parsed; x_req.note is a short note. x_req.needs is a list of the required information items separated by semicolons (each item trimmed, empty items dropped); x_req.provided is a list in the same form of the items that have been provided; each provided item is matched to a needs item ignoring capital letters and spaces at both ends, so a needs item is provided when some provided item matches it. x_req.stage is one of the names in req_stages, matched ignoring capital letters and spaces at both ends; when a name is written twice in req_stages the first position is used, and the last name is the fulfilled stage by its text. The rows stand in the order written and are numbered 1, 2, 3. The record only writes down what the author wrote. The only derived values are the row numbers, for each request with at least one needs item the tally p of n (p = needs items matched by a provided item, n = needs items) shown under the Information cell, and the caption n requests followed by one count for each stage in the author's order, written name and count, for example 6 requests: received 1, information needed 2, in progress 2, fulfilled 1 (a stage with a count of zero is left out; a request with a missing or unknown stage is counted in n only). There is no percentage, no completion claim, no service level, no age and no due date. The Information cell draws every needs item (one to a line, a small box before it: filled with a tick when it is provided, empty otherwise) and then every provided item that matches no needs item on its own line with the box filled and the words (not in needs); nothing is cut. The Progress cell draws the stage name and a strip of small boxes, one for each stage, filled up to and including the stage (with the ink of the theme, or the accent of a dark theme).

- DDN-REQ-BOARD: no req_board is a warning while drafting and an error in a review. DDN-REQ-STAGES: no req_stages is a warning while drafting and an error in a review; fewer than two different names, or a name written twice, is an error. DDN-REQ-STAGE (error): a stage that is not one of the names in req_stages (checked only when req_stages names at least one stage); (warning): a request with no stage. DDN-REQ-KIND (error): a kind other than request. DDN-REQ-PROVIDED (warning): a provided item that matches no needs item. DDN-REQ-FULFILLED (warning): a request at the last stage with needs items that are not all provided (fulfilled with information outstanding), and a request at the last stage with no evidence (fulfilled without evidence). DDN-REQ-OWNER (warning): a request with no owner. DDN-REQ-DUPLICATE (warning): two requests with the same id text, ignoring capital letters and spaces at both ends. DDN-REQ-EMPTY (warning): no request. No diagnostic is made about the number of requests, their age or any service level. Not in version 1: a service catalogue, request forms or templates, approvals, automated provisioning or fulfilment, SLA timers, due dates and ageing, queues or assignment rules, linking requests to changes or incidents.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "req.board@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the record in the view as req_board and the stage names as req_stages (separated by semicolons, from first to last; the last is the fulfilled stage); add req_note if it applies; create one object for each request, in the order you want it shown, with its id, requester, owner, needs and provided (items separated by semicolons), stage (one of the stages) and evidence.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- a service catalogue

- request forms or templates

- approvals

- automated provisioning or fulfilment

- service-level timers

- due dates and ageing

- queues or assignment rules

- linking requests to changes or incidents

- deciding that a request is complete

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/req-board-1.html). Current contract: `ddn-next-1`, utility API 1.0.

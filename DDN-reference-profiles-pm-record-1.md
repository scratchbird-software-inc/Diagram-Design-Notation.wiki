[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# pm.record@1

Postmortem record (initial pack): what happened (a timeline), what it affected (the impact), the conditions the author lists as contributing factors with the evidence for each, and the follow-up actions with the factors each addresses. A header band holds the title, the incident, the summary, the impact and a note as written. Three sections follow: Timeline (the events in the order written, the time in a left column, a vertical rule with a dot for each event, the event text and the source), Contributing factors (cards numbered F1, F2, ... with a small category label, the factor text and the evidence line) and Follow-up actions (a table with the columns No., Action, Owner, Due, Addresses, Status and Evidence; the Status cell is a chip with the word; the Addresses cell holds the numbers of the matched factors). A caption gives "e events, f factors, a actions: o open, p in progress, d done, x dropped". It records what the author wrote: it never infers a cause, never names a root cause or assigns blame, and never claims that a follow-up will prevent a recurrence.

graph projection Postmortem

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-pm-record-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are pm_title (the title of the postmortem exactly as written; required), pm_incident (the incident name or reference and its period as written, never parsed), pm_summary (as written), pm_impact (who or what was affected and how, as the author states it) and pm_note (optional). All five are prefixed so that they cannot be mistaken for another profile's options (scale and others are used elsewhere). An entry is an element with the role object and x_pm.kind event, factor or action (a missing kind is a warning while drafting and an error in a review, any other word is an error; the element is listed under a last heading). The title of the element is what happened (event), the contributing factor as the author states it (factor) or the follow-up action (action). On an event: x_pm.time (text as written, never parsed, drawn in the left column), x_pm.source (text as written: where the observation comes from) and x_pm.note. On a factor: x_pm.category (text as written, optional), x_pm.evidence (text as written) and x_pm.note. On an action: x_pm.owner and x_pm.due (text as written; the due is never parsed), x_pm.status (one of the fixed lowercase words open, in progress, done, dropped; missing is allowed and drawn blank; any other word is an error), x_pm.addresses (a list of factor titles separated by semicolons), x_pm.evidence (follow-up evidence as written) and x_pm.note. Each item of addresses is trimmed and matches the first factor with the same title ignoring capital letters and spaces at both ends. Elements with the role note stand to the right.

- A header band holds the title, the incident, the summary (under a small heading Summary), the impact (under a small heading Impact) and the note. Under it stand three sections, each with a heading: Timeline, Contributing factors and Follow-up actions; a section with no entries is drawn with its heading and the words none written. The Timeline lists the events in the order written as rows: the time in a left column, a vertical rule with a dot for each event, the event text and, in smaller type, the source (after the word Source:) and the note. The factors are cards numbered F1, F2, ... in the order written, each with its category in small bold type, the factor text, the evidence line (after the word Evidence:) and the note. The actions are a table in the order written with the columns No. (A1, A2, ...), Action (with the note under it), Owner, Due, Addresses, Status and Evidence. The Status cell is a white chip with an outline and a dot of one colour for each word (so that it is read on a light and on a dark surface; a grey chip for an unknown word). Every row and card grows to hold every word; nothing is cut. The record writes down what was written: it never infers a cause, never names a root cause, never assigns blame and never says that a follow-up will prevent a recurrence.

- The factor numbers (F1, F2, ... in the order written), the action numbers (A1, A2, ...), the Addresses cell of each action (the numbers of the matched factors, in rising order, each once, written F1, F3; an item that matches no factor is never drawn there) and the caption are the only derived values: "e events, f factors, a actions: o open, p in progress, d done, x dropped" (the three counts are always written, with the singular for 1; a count of zero is left out of the status list and the part after the colon is left out when no action has a status word). There is no ranking of factors, no percentage, no root cause wording, no recurrence claim and no diagnostic about the number of entries, about words in free text or about whether the factors are complete.

- DDN-PM-TITLE: no pm_title is a warning while drafting and an error in a review. DDN-PM-KIND: a missing kind is a warning while drafting and an error in a review; an unknown kind is an error. DDN-PM-STATUS (error): an unknown status word. DDN-PM-ADDRESS (error): an addresses item that matches no factor. DDN-PM-UNADDRESSED (warning): a factor that no action addresses (factor with no follow-up action; the warning is about the record only). DDN-PM-ACTION (warning): an action that addresses no factor, and an action with no owner. DDN-PM-DONE (warning): status done with no evidence (done without follow-up evidence). DDN-PM-EVIDENCE (warning): a factor with no evidence. DDN-PM-TIME (warning): an event with no time. DDN-PM-DUPLICATE (warning): two factors with the same title, or two actions with the same title, ignoring capital letters and spaces at both ends. DDN-PM-EMPTY (warning): no events, no factors and no actions. Not in version 1: causal diagrams or a five-whys chain (the whys tree and fishbone profiles cover them), severity or priority scoring, an incident timeline of machine events (the incident timeline profile covers it), recurrence claims, person-level attribution, linking to tickets, running the follow-up.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "pm.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the title in the view as pm_title (and pm_incident, pm_summary, pm_impact and pm_note if they apply); create one object for each event, factor and action, in the order you want it shown, with its kind and the fields of that kind: time and source for an event; category and evidence for a factor; owner, due, status, addresses (factor titles separated by semicolons) and evidence for an action.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- causal diagrams or a five-whys chain

- severity or priority scoring

- an incident timeline of machine events

- recurrence claims

- person-level attribution

- linking to tickets

- running the follow-up

- inventing causation or assigning blame

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/pm-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

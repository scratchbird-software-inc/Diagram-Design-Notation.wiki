[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# dd.diamond@1

Double Diamond: a record of the four phases Discover, Define, Develop and Deliver, drawn left to right as two diamonds (the first widens then narrows around Define, the second around Deliver). The author's records (research, problem, concept and evidence) stand in the phase they belong to, and numbered arrows show what led to what, including arrows that go back to an earlier phase (iteration). The reason for each arrow is listed under the picture. A caption gives "r records, a arrows, k rounds". It records what happened: it never forces a linear order and never says a phase is ready or finished.

graph projection Double Diamond

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-dd-diamond-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`sysml.trace`](DDN-reference-roles-relation-sysml-trace)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.trace` | object | object | Allowed |

## Profile verification

- Each phase is an element with the role container and x_dd.kind phase, and x_dd.phase is one of the lowercase words discover, define, develop or deliver (any other word is an error). The four phases are always drawn left to right in that fixed order, whatever order they are written in; a phase that is not written is drawn as an empty dashed column labelled with its phase word. Each record is an element with the role object, written indented under the phase that holds it, so it is a member of that phase, and drawn as a card stacked in the column in the order written. x_dd.kind on a record is research, problem, concept or evidence; x_dd.round (text as written, never parsed), x_dd.source (text as written) and x_dd.note are drawn on the card. The roles container and object are used because they already mean "a group that holds things" and "a plain box"; DDN has no role named phase or record, and none is added.

- Each arrow is a connect with the relation role sysml.trace, written from the earlier record to the record it led to, drawn as a straight arrow between the edges of the two cards with a small number badge near its start; the arrows are numbered in the order written. sysml.trace is used because it is an existing directed link between any two elements that claims nothing stronger than "is connected to"; DDN has no relation role named led-to, and none is added. x_dd.why is the reason in words: it is listed under the diagram as "n. why text" (never hidden, whatever the room). An arrow may go forward, skip a phase or go back to an earlier phase (iteration); arrows may cross each other and pass behind cards.

- The drawing has a strip above the columns with two diamond outlines (one over Discover and Define, one over Develop and Deliver) and the phase names. The only derived values are the caption "r records, a arrows, k rounds" (a repeated arrow counts once; k is the number of different non-empty round texts as written). There is no readiness, completeness or percentage for a phase and no order check.

- DDN-DD-PHASE (error): an unknown phase word, a phase written twice, or a record in no phase; each of these is drawn in an extra dashed column after the four (a record in no phase under "No phase"). DDN-DD-KIND: an unknown kind is always an error, a missing kind is a warning while drafting and an error in a review. DDN-DD-SELF (error): an arrow from a record to itself (not drawn, not counted). DDN-DD-DUPLICATE (warning): the same arrow written twice in the same direction. DDN-DD-WHY: an arrow with no why text is a warning while drafting and an error in a review. DDN-DD-EVIDENCE (warning): a deliver phase with records but no evidence record. DDN-DD-ORPHAN (warning): a record with no arrow in or out, when there are two or more records. No rule judges an arrow that goes back, skips a phase or a phase that is missing. Not in version 1: a forced linear flow, automatic readiness or gates, dates, owners, several projects on one page and other frameworks' phase names.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "dd.diamond@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the four phases and the records inside them; set the kind, round, source and note of a record; connect each record to the record it led to and write why on the arrow.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- a forced linear flow

- automatic readiness or gates

- dates

- owners

- several projects on one page

- other frameworks' phase names

- saying a phase is finished

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/dd-diamond-1.html). Current contract: `ddn-next-1`, utility API 1.0.

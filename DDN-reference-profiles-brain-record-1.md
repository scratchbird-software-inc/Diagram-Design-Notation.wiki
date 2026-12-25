[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# brain.record@1

Brainstorm record: the prompt (the question the group was asked) in a header band, and the ideas captured, drawn as note cards in the order written, optionally under round headings. An idea may show its contributor, a note and its status (kept, parked or the author's own word) as written; a parked idea has a dashed outline. A caption gives "n ideas in r rounds (p parked)". It records the output of a brainstorm as a static diagram: it does not run or control a session, never claims that one author's board is a multi-person brainstorm, and never ranks, groups, judges or scores ideas.

graph projection Brainstorm record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-brain-record-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view option prompt (text, optional) is the question the group was asked, drawn as written in a header band above the rounds and wrapped; it is never computed. There is no other view option. Each idea is an element with the role object and x_brain metadata: kind idea (optional), contributor (text as written; the word anonymous is only drawn as written and is no guarantee of anonymity), round (text label as written, never parsed), note (text) and status (kept, parked or the author's own word, shown as written). A round is an element with the role container and x_brain.kind round (optional), whose title is the round's name. Elements with the role note stand to the right.

- Rounds use one mechanism: an idea written inside a container is a member of that round and stands under its heading, in the order written; an idea's own round text is ignored when the idea is inside a container. An idea outside any container is drawn in an unlabelled first block, unless it has round text: ideas outside any container with the same round text (trimmed, compared as written) stand together under a heading made of that text, in the order of their first appearance, after the unlabelled block. The container rounds come last, in the order written. The ideas of a block are cards in a grid left to right, at most four in a row, wrapping to the next row; a parked idea has a dashed outline and its status word; the contributor and the note are drawn small under the idea text. Every authored text is drawn: a card grows to hold it.

- The only derived value is the caption "n ideas in r rounds (p parked)": n counts the ideas, r the blocks that have a heading and p the ideas whose status is parked. There is no count per contributor, no ranking, no grouping or theme and no judgement of an idea. The profile records the output of a brainstorm; it does not run or control a live session. A single author's board is a record of what that author wrote and is never claimed to be a multi-person brainstorm.

- DDN-BRAIN-PROMPT: no prompt is a warning while drafting and an error in a review. DDN-BRAIN-KIND (error): an object kind word other than idea, or a container kind word other than round (a missing kind is accepted: an object is an idea and a container is a round). DDN-BRAIN-STATUS (warning): a status word other than kept or parked. DDN-BRAIN-EMPTY (warning): a record with no idea, or a round with no idea. DDN-BRAIN-DUPLICATE (warning): two ideas whose texts are the same after trimming and ignoring case; the later ones are marked. DDN-BRAIN-NEST (error): a round inside a round, or an idea inside an idea; the inner one is still drawn, as if it stood beside the outer one. There is no diagnostic about the number of ideas or contributors. Not in version 1: running or controlling a live session, timers, voting, ranking, grouping, themes, anonymity guarantees, attendance, per-contributor statistics.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "brain.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the prompt in the view; create the ideas and set each one's contributor, note and status; put ideas inside a round (a container) to group them under its heading.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- running or controlling a live session

- timers

- voting

- ranking

- grouping and themes

- anonymity guarantees

- attendance

- per-contributor statistics

- judging an idea

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/brain-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

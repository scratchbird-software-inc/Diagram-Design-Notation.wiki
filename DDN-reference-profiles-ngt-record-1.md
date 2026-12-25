[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# ngt.record@1

Nominal group technique record: the question the group was asked and the four phases of a nominal group session, in order, as a static record of the RESULT: (1) the private lists, the ideas each participant wrote alone, drawn as small columns; (2) the round-robin list, the single combined list in the order the ideas were called out, each idea with its round-robin number #n; (3) a clarification note for each idea that was clarified (not debated); (4) the individual ranking, a table with a row per combined idea and a column per participant, the total of each idea being the plain sum of the numbers the participants wrote. The scale is drawn as the author wrote it. A caption gives "p participants, i ideas, r ranked". It records what the author wrote: it does not run a session, never interprets the scale, never orders or ranks the ideas by total, never declares a winner and never claims consensus. A drawing that lacks these phases, such as an unrestricted sticky-note discussion, is not a nominal group technique record.

graph projection Nominal group technique record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-ngt-record-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are question (text: the question the group was asked, drawn as written in a header band), ranking_scale (text: the ranking convention exactly as the author wrote it, for example "5 points, 5 is best" or "rank 1 is best", drawn as written; the profile does not interpret it) and participants (optional text: the participants as written, never parsed). Each idea is an element with the role object and x_ngt metadata: kind idea (optional), by (text: who wrote it, as written), clarification (text as written) and ranks (text of the form "Name:number, Name:number": each part is split at the commas, the name is what stands before the last colon of the part and the number what stands after it; a number must be finite). Each private list is an element with the role container and x_ngt kind private (optional); the title of the container is the participant's name. Elements with the role note stand to the right.

- Phases use one mechanism: an idea written inside a container belongs to the private list of that participant (phase 1, drawn as a small column on the left); an idea written outside every container belongs to the combined list. The order the combined ideas are written is the round-robin order (phase 2): each shows its round-robin number #n, counting from 1. The same idea text may stand in several private lists and once in the combined list. The combined ideas carry the clarification (phase 3, drawn as a note beside the idea) and the ranks (phase 4). The ranking is a table to the right: a row for each combined idea, a column for each participant in the order of first appearance in the ranks, and a last column Total holding the plain sum of the numbers written for that idea; an idea a participant did not rank shows "-" in that cell, and an idea with no numbers shows "-" as its total. Every authored text is drawn: a card or a column grows to hold it.

- The derived values are only the total of each idea (the plain sum of the numbers written for it, drawn as a number rounded to four decimals with the trailing zeros trimmed) and the caption "p participants, i ideas, r ranked": p counts the distinct names of the private lists and of the ranks (ignoring case), i the combined ideas and r the combined ideas that have at least one number. There is no winner mark, no ordering or ranking by total, no average, no ranking position and no consensus wording. The profile records the RESULT of a nominal group session as a static diagram; it does not run a session, and a drawing that is only an unrestricted sticky-note discussion is not a nominal group technique record.

- DDN-NGT-QUESTION: no question is a warning while drafting and an error in a review. DDN-NGT-SCALE: ranks are written but no ranking_scale is a warning while drafting and an error in a review. DDN-NGT-KIND (error): a container kind word other than private, or an object kind word other than idea (a missing kind is accepted). DDN-NGT-RANKS (error): a part of a ranks text that does not read as a name, a colon and a number, or whose number is not finite; (warning): the same participant named twice in one idea (both numbers are drawn and both are added). DDN-NGT-PARTICIPANT (warning): a participant who ranks some of the combined ideas but not all ("participant ranked only k of n ideas"). DDN-NGT-PRIVATE (warning): when private lists exist, a combined idea whose text (ignoring case and the spaces at the ends) is in no private list. DDN-NGT-NEST (error): a private list inside a private list or inside an idea, or an idea inside an idea; the inner one is still drawn, as if it stood beside the outer one. DDN-NGT-EMPTY (warning): no combined idea. There is no diagnostic about the number of ideas or participants and none that checks the values of the scale. Not in version 1: running a session, timers, anonymity guarantees, interpreting the scale, ordering or ranking ideas by total, declaring a winner, ties, weights, several questions on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "ngt.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the question, the ranking_scale and the participants in the view; create each private list (a container) with the ideas the participant wrote alone; write the combined ideas outside every container in the order they were called out and set each one's by, clarification and ranks.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- running a session

- timers

- anonymity guarantees

- interpreting the scale

- ordering or ranking ideas by total

- declaring a winner or consensus

- ties

- weights

- several questions on one page

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/ngt-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

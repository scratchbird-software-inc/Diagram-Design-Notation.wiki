[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# affinity.record@1

Affinity grouping record: notes (ideas, observations) arranged into the named groups the author formed, drawn as blocks in a grid with a heading and a count, the note cards stacked inside in the order written. Every note keeps its original number (#n, its place in the written order of the whole view, whichever group it sits in); a note may carry group annotations from other groups (small tags, counted as "+m also" on the group that is named) and a discussion pin with the author's reason, and a contributor, all drawn as written. Notes outside every group stand in a dashed Ungrouped block. A caption gives "g groups, n notes, p pins". It records the grouping the author made as a static diagram: it does not run a session, never claims that the groups reflect consensus, never counts a pin as a vote and never ranks.

graph projection Affinity grouping record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-affinity-record-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- There is no view option. Each group is an element with the role container and x_affinity metadata: kind group (optional) and note (text, a short remark about the group, drawn small under its count). The title of the container is the name of the group. Each note is an element with the role object and x_affinity metadata: kind note (optional), also (text: the names of OTHER groups the note is also annotated with, separated by commas and matched against the group titles ignoring case and spaces at the ends), pin (text: the author's reason for a discussion pin, drawn with a pin mark; it is never a vote and never counted as one) and contributor (text as written). The title of the object is the note. Elements with the role note stand to the right.

- Groups use one mechanism: a note written inside a container is a member of that group and stands in its block, in the order written. A note outside every container is drawn in a dashed Ungrouped block, which comes last and is not counted as a group. Groups are drawn in the order written as blocks in a grid left to right, at most four blocks in a row, wrapping to the next row; the blocks of a row are as tall as the tallest. Each block has a heading (the group name), a count line "n notes" (with " (+m also)" when m notes elsewhere name this group in also) and the note cards stacked below. Every note keeps its original number: its position, counting from 1, among all the notes of the view in the order written, drawn as #n on the card whichever group it sits in. Every authored text is drawn: a card or a block grows to hold it.

- The derived values are only the count line of each group, the "+m also" on it and the caption "g groups, n notes, p pins": g counts the groups, n all the notes drawn (also those in the Ungrouped block) and p the notes that have a pin. There is no percentage, no ranking, no score and no claim of consensus. The profile records the grouping the author made; it does not run or control a live session, it never counts a pin as a ballot (use a voting profile for votes) and it never moves a note: the original number and place of every note are kept.

- DDN-AFFINITY-KIND (error): a container kind word other than group, or an object kind word other than note (a missing kind is accepted). DDN-AFFINITY-ALSO: an also name that matches no group title is a warning; an also that names the note's own group is an error. DDN-AFFINITY-NEST (error): a group inside a group or inside a note, or a note inside a note; the inner one is still drawn, as if it stood beside the outer one. DDN-AFFINITY-DUPLICATE (warning): two groups with the same title ignoring case, or two notes with the same text in one group (the later one is marked). DDN-AFFINITY-EMPTY (warning): a group with no notes, or a view with no notes. DDN-AFFINITY-UNGROUPED: any note outside every group is a warning while drafting and an error in a review. There is no diagnostic about the number or size of the groups and none about pins. Not in version 1: live sessions, voting, consensus claims, rankings, automatic clustering, moving notes.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "affinity.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the groups (containers) and put the notes inside them; set each note's also, pin and contributor; notes outside every group are drawn in the Ungrouped block.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- running or controlling a live session

- voting (a pin is never a ballot)

- consensus claims

- ranking

- automatic clustering

- moving notes

- losing the original number or place of a note

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/affinity-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

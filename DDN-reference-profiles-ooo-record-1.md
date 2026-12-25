[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# ooo.record@1

1-2-4-All record: the prompt, then the four stages left to right in a fixed order, Solo (each person's own notes), Pairs (what each pair settled on), Fours (what each group of four settled on) and All (what the whole group shared), as a static record of the RESULT of one session. The entries are cards inside their stage and numbered links show which earlier entry fed which later one; the numbered list under the drawing names each link. A caption gives the number of entries in each stage and of links. It records what was written: it does not run a session, never ranks an idea, never measures participation or equality and never says that a stage was completed. A drawing that lacks the prompt and entries written inside stages is not a 1-2-4-All record.

graph projection 1-2-4-All record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-ooo-record-1)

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

- The view options (all text) are prompt (text: the question or invitation the group was given, drawn as written in a header band) and minutes (text: the minutes of the stages exactly as written, for example "1, 2, 4, 5", drawn as written in the header band; it is never read as numbers). Each stage is an element with the role container and x_ooo.kind stage (optional), and x_ooo.stage is one of the lowercase words solo, pairs, fours or all (any other word is an error); x_ooo.note is an optional text drawn under the stage name. The four stages are always drawn left to right in that fixed order, whatever order they are written in; a stage that is not written is drawn as an empty dashed column labelled with its stage word. A stage written twice, a stage with an unknown word and the entries in no stage are drawn in dashed extra columns after the four. Each entry is an element with the role object written inside a stage; its title is the text of the entry, x_ooo.who (optional text: a name, a pair or a group label, drawn as written) and x_ooo.note (optional text) are drawn on the card. Elements with the role note stand to the right.

- Each link is a connect with the relation role sysml.trace, written from the entry of an earlier stage to the entry of a later stage that it fed ("this fed that"). sysml.trace is used because it is an existing directed link between two elements that claims nothing stronger than "is connected to"; here it means only that the author wrote that the earlier entry fed the later one. A link may skip a stage (solo to all is allowed). A link is drawn as a straight arrow between the facing edges of the two cards (it may cross other cards or links), with a small number badge; the links are numbered in the order written, and a numbered list under the caption gives each one as "n. from to to" with the two titles as written, so no text is left out.

- The only derived values are the caption "s solo notes, p pairs, f fours, a shared (k links)" (the numbers of entries in the stage with each word, and of links; a repeated link counts once) and the numbers of the links. There is no participation measure, no completeness, no ranking and no claim that a stage was held or finished, and no diagnostic about a missing stage or about the number of entries in a stage. The profile records the RESULT of one 1-2-4-All session as a static diagram; the catalogue entry describes live facilitation, and this profile is not a conferencing platform and never claims that the method ensured equal participation.

- DDN-OOO-PROMPT: no prompt is a warning while drafting and an error in a review. DDN-OOO-STAGE (error): an unknown stage word, a stage written twice, or an entry outside any stage; a stage with no stage word is a warning while drafting and an error in a review. DDN-OOO-KIND (error): a container kind other than stage. DDN-OOO-LINK (error): a link from a later stage to an earlier or the same stage, or from or to something that is not an entry. DDN-OOO-SELF (error): a link from an entry to itself (not drawn, not counted). DDN-OOO-DUPLICATE (warning): the same link written twice (drawn and counted once). DDN-OOO-ORPHAN (warning): an entry in the pairs, fours or all stage with no incoming link ("output with no recorded input"); entries of the solo stage are exempt. DDN-OOO-EMPTY (warning): no entry at all. Not in version 1: running a session, timers, any participation or equality claim, ranking, voting, several prompts on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "ooo.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the prompt in the view; create the stages (containers with x_ooo.stage solo, pairs, fours or all) and the entries inside them (objects, with who and note), then connect each entry to the later entry it fed.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- running a session

- timers

- any participation or equality claim

- ranking

- voting

- several prompts on one page

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/ooo-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# mvote.record@1

Multivoting record: the question and the per-person allowance as written, then one block for each round of a multivote, as a static record of the RESULT: the items that were eligible as the rows of a table, a column for each voter's ballot holding the votes that voter put on each item, a last column Total holding the plain sum of each row, and a footer row Votes used holding the plain sum of each voter's numbers. Runoff rounds repeat the structure with fewer items. A caption gives "r rounds, i items, v voters". It records what the author wrote: it does not run a vote, never presents a native pin as a ballot, never picks runoff items, never orders the items by total, never declares a winner, a tie, a consensus or a decision. A drawing that lacks eligible items and ballots with numbers is not a multivoting record.

graph projection Multivoting record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-mvote-record-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are question (text: the question that was voted on, drawn as written in a header band) and allowance (text: the per-person allowance as written, for example "5 votes each", drawn as written; the first whole number found in it is read only by the check DDN-MVOTE-OVER, and with no number that check is off). Each round is an element with the role container and x_mvote kind round (optional); its title is the name of the round, for example "Round 1" or "Runoff". Everything written inside a round is that round's data; objects written outside every container form one unnamed round. Inside a round an element with the role object and x_mvote kind item (title = the item text) is an eligible item, and one with kind ballot is a ballot with voter (text: the person's name or label as written; the word anonymous is only drawn as written) and votes (text of the form "ItemTitle:number, ItemTitle:number": split at the commas, the item title is what stands before the last colon of the part, matched to an item title of the same round ignoring case and the spaces at the ends, and the number what stands after it; a number must be finite and not negative). An object with no kind is a ballot when it has a voter or votes and an item otherwise. Elements with the role note stand to the right.

- Each round is drawn as a block under its heading: a table whose rows are the items in the order written and whose columns are the ballots in the order written (the header is the voter, or the title when no voter is written), a cell holding the votes that ballot put on that item ("-" for none; two numbers for the same item are drawn joined with " + " and both are added), and a last column Total holding the plain sum of the row; a footer row Votes used holds the plain sum of each ballot's numbers. A vote for a title that matches no item is still drawn, as an extra row marked "not in this round", and counted in the sums. A votes part that does not read is left out of the sums and drawn under the table as written. Every authored text is drawn: rows and columns grow to hold it.

- The derived values are only the total of each item, the votes used of each ballot (plain sums, drawn as numbers rounded to four decimals with the trailing zeros trimmed) and the caption "r rounds, i items, v voters": r counts the rounds drawn, i the distinct item titles (ignoring case) and v the distinct voter names (ignoring case); a ballot with no voter text is not counted. There is no winner mark, no ordering by total, no ranking position, no percentage, no consensus wording and no automatic choice of runoff items. The profile records the RESULT of a multivote as a static diagram; it does not run a vote, and the native pins are never read as votes.

- DDN-MVOTE-QUESTION: no question is a warning while drafting and an error in a review. DDN-MVOTE-ALLOWANCE: ballots are written but no allowance is a warning while drafting and an error in a review. DDN-MVOTE-KIND (error): a container kind word other than round, or an object kind word other than item or ballot. DDN-MVOTE-VOTES (error): a votes part that does not read as a title, a colon and a number, a number that is not finite or is negative, or an item title that matches no item of the round ("vote for an item that is not in this round"). DDN-MVOTE-OVER (warning): a ballot whose votes used is greater than the number read from the allowance ("votes used exceeds the allowance written"). DDN-MVOTE-DUPLICATE (warning): the same voter on two ballots of one round, or two items with the same title in one round. DDN-MVOTE-NEST (error): a round inside a round or an object inside an object; the inner one is still drawn, as if it stood beside the outer one. DDN-MVOTE-EMPTY (warning): a round with no items, a round with no ballots, or a record with no round at all. There is no diagnostic about the number of voters or items and none about runoff rounds. Not in version 1: running a vote, anonymity guarantees, pins or any native discussion marker as votes, picking runoff items automatically, ties, winners, weights, percentages.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "mvote.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the question and the allowance in the view; create each round (a container) with its items (objects, kind item) and the ballots (objects, kind ballot) with the voter and the votes written as Title:number, Title:number.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- running a vote

- anonymity guarantees

- native pins or any discussion marker as votes

- picking runoff items automatically

- ties

- declaring a winner or consensus

- weights

- percentages

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/mvote-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

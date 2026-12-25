[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# qfd.house@1

House of quality (initial pack): one QFD matrix. Customer needs are the rows, each with a weight; engineering characteristics are the columns, each with an optional unit and direction; the cell where a need and a characteristic meet shows the relationship strength number the author wrote on the need, drawn with a ring style (1 open circle, 3 double ring, 9 filled); the roof above the columns marks each pair of characteristics the author correlated as positive (plus) or negative (minus); a bottom row gives the importance of each characteristic, the sum over the needs of the weight times the number in its cell. A caption gives "n needs, c characteristics". It records what the author wrote: it never decides which trade-off is valid, never proposes targets, never ranks the characteristics or marks a best one, and it is one house only (no multi-phase QFD cascade).

graph projection House of quality

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-qfd-house-1)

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

- The only view option is qfd_strengths (text, optional but expected: the strength symbols and their numbers as written, for example "blank 0, weak 1, medium 3, strong 9"; drawn as a legend and never read; the option is not called scale because that name belongs to the gantt chart). The view title is the normal view title. Every row and column is an element with the role object and x_qfd.kind: need (a customer need, a row) or characteristic (an engineering characteristic, a column). Rows and columns are drawn in the order written. A need has x_qfd.weight (a finite number that is not negative; a number written as text is an error) and an optional x_qfd.note (text, drawn under the title). A characteristic has an optional x_qfd.unit (text, drawn under the title) and an optional x_qfd.direction (up, down or target, drawn as an arrow glyph above the column: an arrow pointing up, an arrow pointing down or a ring; any other word is an error and is drawn as written under the house) and an optional x_qfd.note (text). An object with no kind, or with an unknown kind, is not part of the house and is drawn as written under it. Elements with the role note stand to the right.

- The relationships are written on the need as x_qfd.links, a text of the form "CharacteristicTitle:number, CharacteristicTitle:number": split at the commas; each part is split at its LAST colon, the title is the text before it and the number the text after it; the title is matched to the title of a characteristic ignoring capital letters and the spaces at its ends (a title that contains a comma cannot be linked); the number must be finite and not negative (a decimal such as 0.5 is allowed). The strengths used in the calculation are exactly these numbers and nothing is read from the qfd_strengths legend. A cell shows the number written, with a symbol for the three bands 1 (open circle), 3 (double ring) and 9 (filled circle); any other number, including 0 and decimals, is drawn as the number alone; a cell with no number written is empty. When a need names the same characteristic twice the first number is used and the repeat is drawn as written under the house.

- The roof is made of connects with the relation role assoc between two characteristics, each with x_qfd.correlation positive (drawn as a plus) or negative (drawn as a minus). The mark stands in the roof cell where the two columns meet: the roof is a triangle above the columns whose cells are diamonds, the cell of the columns i and j (i before j, counting from 0 in the order written) centred half way between the two column centres and (j - i) half column widths above the top of the headings. assoc is used because a correlation has no direction and claims no cause. The roof is drawn only when at least one correlation is drawn. A correlation with no word is not drawn (a warning while drafting, an error in a review); an unknown word, a correlation from or to a need and a correlation from a characteristic to itself are errors and are not drawn, and the same pair of characteristics correlated twice (in either direction) is a warning in which the first one written is kept.

- The only derived values are these. The importance of a characteristic is the sum, over the needs in the order written, of (the weight of the need x the number in its cell), where a need whose weight is missing or not a valid number adds nothing and a need with no number in the cell adds nothing; the sum is rounded to 12 significant digits to remove binary noise and shown with at most 4 decimals, trailing zeros removed, in the bottom row Importance. A characteristic nobody links has importance 0. The caption reads "n needs, c characteristics". There is no ranking, no relative percentage, no target value and no highlight of a best characteristic; the importance is never normalised and the weights are never normalised. Every authored text is drawn: when a text cannot be placed in the house (an unread part of a links text, a title that matches no characteristic, a repeated characteristic, an unknown direction or kind, a correlation that is not drawn) it is drawn as written under the house.

- DDN-QFD-WEIGHT: a weight that is present but is not a finite number that is not negative is an error; a need with no weight is a warning while drafting and an error in a review. DDN-QFD-LINKS (error): a part that does not read as title:number, a number that is negative or not finite, or a title that matches no characteristic. DDN-QFD-KIND: an unknown kind is an error; an object with no kind is a warning while drafting and an error in a review. DDN-QFD-DIRECTION (error): a direction other than up, down or target. DDN-QFD-CORRELATION: an unknown correlation word, a correlation from or to a need, or a correlation from a characteristic to itself is an error; a correlation with no word is a warning while drafting and an error in a review. DDN-QFD-DUPLICATE (warning): two needs or two characteristics with the same title ignoring case, the same pair correlated twice, or a characteristic named twice in the links of one need. DDN-QFD-EMPTY (warning): no needs, or no characteristics. DDN-QFD-STRENGTHS: no qfd_strengths text is a warning while drafting and an error in a review. There is no diagnostic about the number of needs or characteristics. Not in version 1: the four-phase QFD cascade, competitive benchmarking columns, target values and technical difficulty rows, automatic trade-off or conflict detection from the roof, normalising weights.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "qfd.house@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the strength legend in the view; create one object for each customer need with its kind, weight and links, and one object for each engineering characteristic with its kind, unit and direction; connect two characteristics and set the correlation to show a roof mark.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- the four-phase QFD cascade

- competitive benchmarking columns

- target values and technical difficulty rows

- automatic trade-off or conflict detection from the roof

- normalising weights

- ranking the characteristics

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/qfd-house-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# kano.model@1

Kano model (initial pack): the record of a Kano survey as the author wrote it. At the top the author's classification table is drawn as a 5 x 5 grid (the functional answer as the row, the dysfunctional answer as the column, the category word in each cell the author wrote, blank for a cell not written). Under it each feature stands as a row: its name, a stacked horizontal bar of the number of responses in each of the six categories (every response classified by looking its pair of answers up in the author's table), the six counts as text, the number of responses and the most common category when exactly one category has the highest count. The responses are not drawn one by one except as counts; the who and note texts of the responses are drawn as a small list under the feature. A caption gives "f features, r responses". It records what the author wrote: it never infers a preference from one answer, never recommends what to build, never applies a threshold, a coefficient or a strategy label, and does not define the survey.

graph projection Kano model

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-kano-model-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The only view option is kano_table (text, optional while drafting and required for a review: the author's classification table, the 25 cells written as functional/dysfunctional=category separated by commas, for example "like/like=questionable, like/expect=attractive"; there is no built-in table; the option is not called scale or columns because those names belong to other profiles). The five answer words are fixed and written in lowercase: like, expect, neutral, tolerate, dislike. The six category words are fixed and written in lowercase: attractive, one-dimensional, must-be, indifferent, reverse, questionable. Each part of the table is split at its last equals sign into a pair and a category and the pair is split at the slash into the functional and the dysfunctional answer; each word must be exactly one of the fixed words (after the spaces at its ends are removed). A part that does not read, a word that is not a fixed word, or a cell written twice with different categories (the first one written is kept) is an error and is drawn as written under the diagram; a cell written twice with the same category is not an error. The table is drawn as a 5 x 5 grid, the functional answers as rows and the dysfunctional answers as columns, each in the fixed order like, expect, neutral, tolerate, dislike, with the category word in each cell the author wrote and a blank cell for each cell not written.

- Each feature is an element with the role container and x_kano.kind feature (optional); its title is the feature name and an optional x_kano.note is drawn under it. Each response is an element with the role object written inside a feature, with x_kano.kind response (optional), x_kano.functional (the answer to "how do you feel if the feature is present?"), x_kano.dysfunctional (the answer to "how do you feel if it is absent?"), an optional x_kano.who (text as written, never counted as an identity) and an optional x_kano.note. The category of a response is the category the author's table gives for its pair; nothing else decides it. A response whose pair is not in the table, a response with a wrong or missing answer word, and every response when no table is written are not classified: they are counted in the number of responses and in no category, and each is drawn as written in a Not classified line under its feature. Responses are not drawn one by one except as the counts; the title (when written), the who and the note of each response are drawn as one line "title - who: note" (only the parts written) in a list under the feature. A response outside every feature is not counted and is drawn as written under the diagram. Elements with the role note stand to the right.

- The derived values are only these. For each feature: the number of responses written in it (every response, classified or not), the count of responses in each of the six categories (whole numbers, drawn in the fixed order attractive, one-dimensional, must-be, indifferent, reverse, questionable), and the most common category: the name of the category with the strictly highest count when exactly one category has the highest count, drawn as "most common: category"; "most common: tie" when two or more categories share the highest count; "no responses" when the feature has no response; and "most common: none" when it has responses but no response is classified. The caption reads "f features, r responses": f counts the features and r the responses written inside features. The bar of a feature is a stacked horizontal bar of its six counts in the fixed order, segments of zero omitted; all bars share one scale (the largest response count among the features is 360 pixels wide) and a segment is never narrower than 24 pixels; the six counts are also written as text under the bar so that nothing is hidden. There is no threshold, no satisfaction or dissatisfaction coefficient, no importance, no weighting of respondents, no recommendation and no strategy label.

- DDN-KANO-TABLE: no kano_table is a warning while drafting and an error in a review; a table part that does not read, an answer word or category word that is not a fixed word, or a cell written twice with different categories is an error. DDN-KANO-ANSWER (error): a functional or dysfunctional word that is missing or not one of the five, in a response. DDN-KANO-CELL (error): a response whose pair of valid answers is not in the author's table (not reported when no table is written at all). DDN-KANO-KIND (error): a kind other than feature on a container or other than response on an object. DDN-KANO-OUTSIDE (error): a response outside every feature, a feature inside a feature, or an object inside an object. DDN-KANO-DUPLICATE (warning): two features with the same title ignoring capital letters. DDN-KANO-EMPTY (warning): no feature at all, or a feature with no response. There is no diagnostic about the number of responses. Not in version 1: survey design, sample-size guidance, self-stated importance, satisfaction and dissatisfaction coefficients, a built-in classification table, weighting of respondents.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "kano.model@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the classification table in the view as kano_table; create one container for each feature (kind feature) and, inside it, one object for each response with its kind, the functional and dysfunctional answers, and optionally who and note.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- survey design

- sample-size guidance

- self-stated importance

- satisfaction and dissatisfaction coefficients

- a built-in classification table

- weighting of respondents

- inferring a preference from one answer

- recommending what to build

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/kano-model-1.html). Current contract: `ddn-next-1`, utility API 1.0.

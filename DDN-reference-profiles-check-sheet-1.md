[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# check.sheet@1

Check sheet: a template of categories (rows) against columns (for example days, shifts, machines or time stamps) with the tally of the observations written in each cell, the total of each row and column and a grand total, and a caption. It is a blank template when no counts are written. It records what the author wrote: it is not a spreadsheet (no formulas, no cell references) and it never claims that the observers or any measurement were reliable. A drawing that lacks the categories as rows and the columns is not a check sheet.

graph projection Check sheet

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-check-sheet-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options (all text) are sheet (text: the name or purpose of the sheet, drawn as written in a header band), period (text: for example "week 12", drawn as written in the header band; shared with the OKR tree) and check_columns (text: the column labels in order, comma separated, drawn as written, never read as dates or numbers; the option is not called columns because that name belongs to another option). When check_columns is absent the columns are the labels found in the counts of the rows, in order of first appearance. Each row is an element with the role object and x_check.kind category (a missing kind is accepted as category); its title is the category as drawn on the left. x_check.group (optional text) names a group: consecutive rows with the same group text (ignoring case and the spaces at the ends) are drawn under one group heading cell; x_check.note (optional text) is drawn under the category. x_check.counts (optional text) has the form Label:number, Label:number: it is split at the commas, the column label is everything before the LAST colon of a part and is matched to a column label ignoring case and the spaces at the ends; the numbers must be finite non-negative whole numbers. A row with no counts is an empty template row. The rows are drawn in the order written. Elements with the role note stand to the right.

- The table has the category (and the group) on the left, one column for each label, a Total column on the right and a Total row at the bottom. A cell holding a whole number n from 1 to 20 is drawn as tally marks (groups of four vertical strokes crossed by a diagonal fifth stroke, then the remainder as vertical strokes) with the number written small beside them; a number above 20 is drawn as the number only; zero or no count is drawn empty (a dash is not used: an empty cell of a template stays blank). The totals are plain sums of the numbers written. A sheet where no row has counts is simply a blank template: that is not a diagnostic.

- The only derived values are the Total of each row, the Total of each column, the grand total, and the caption "c categories, k columns, n observations" (n is the grand total). There is no percentage, no sorting, no Pareto ordering, no average and no statement that the observers or any measurement were reliable. A check sheet records what the author wrote; it is not a spreadsheet: there are no formulas and no cell references. Not in version 1: formulas or cell references, fractions or measurements instead of counts, automatic sorting, Pareto ordering (the Pareto profile covers it), per-observation timestamps stored separately, validation of observers.

- DDN-CHECK-COLUMNS: no column can be determined at all (no check_columns and no counts) is a warning while drafting and an error in a review. DDN-CHECK-COUNTS (error): a counts part that does not read as Label:number, a number that is not a finite non-negative whole number, or a label that matches no column when check_columns is written (a count for a column that is not on the sheet). DDN-CHECK-DUPLICATE (warning): two categories with the same title and group (ignoring case), the same column label twice in check_columns, or the same column twice in the counts of one row (the numbers are added). DDN-CHECK-KIND (error): a kind other than category. DDN-CHECK-EMPTY (warning): no category at all. There is no diagnostic about the size of a number or the number of categories.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "check.sheet@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the sheet, period and check_columns in the view; create one object for each category (kind category) with an optional group and note and the counts written as Label:number, Label:number.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- formulas or cell references

- fractions or measurements instead of counts

- automatic sorting

- Pareto ordering

- per-observation timestamps stored separately

- validation of observers

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/check-sheet-1.html). Current contract: `ddn-next-1`, utility API 1.0.

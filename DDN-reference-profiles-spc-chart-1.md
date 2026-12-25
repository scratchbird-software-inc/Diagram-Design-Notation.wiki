[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# spc.chart@1

Statistical control chart (initial pack): an individuals and moving-range chart. A run of measurements in written order is drawn as an individuals chart with the baseline mean line (X-bar), the natural process limits (UCL and LCL, X-bar plus or minus 2.66 times the mean moving range), a flag on every point strictly outside the limits and a bracket for the baseline, and below it the moving-range chart (the absolute difference between successive valid points) with its mean line (MR-bar). It records numbers the author wrote and computes only those values by fixed formulas. It never chooses a baseline, applies no run rules (Western Electric or Nelson), makes no process-capability claim and never says that a process is in control or out of control.

graph projection Control chart

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-spc-chart-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are unit (text, optional: the label of the vertical axis of the individuals chart, drawn as written; shared with the burndown chart) and spc_baseline (a whole number: how many of the FIRST valid points form the baseline; it is not called baseline because that name belongs to the chart axes). When spc_baseline is absent the baseline is ALL valid points; the profile never chooses a baseline for the author. The view title is the normal view title. Each measurement is an element with the role object and x_spc.value (a number), x_spc.label (text or a number, the label on the horizontal axis as written, never parsed as a date or a number; the element title is used when x_spc.label is absent) and x_spc.note (optional text, drawn in a list under the charts). The points are plotted in the order written, evenly spaced. A point whose value is missing or not a finite number is not plotted, breaks the line (it is never interpolated) and is skipped by every computation. Elements with the role note stand to the right.

- The only computed values are these. Let b be the baseline points: the first spc_baseline valid points in written order (all valid points when spc_baseline is absent). X-bar is the arithmetic mean of the values of the baseline points, summed in written order. A moving range is the absolute value of x(i) minus x(i-1) for each pair of CONSECUTIVE valid points in written order (a missing point between two valid points does not stop them being consecutive) where both points are baseline points; MR-bar is the arithmetic mean of those moving ranges. UCL = X-bar + 2.66 x MR-bar and LCL = X-bar - 2.66 x MR-bar (2.66 is 3 divided by 1.128, the usual constant for moving ranges of two). Each computed value is rounded to 12 significant digits to remove binary noise before it is compared or drawn. A point (a baseline point or a later one) is flagged when its value is strictly greater than UCL or strictly less than LCL, comparing the unrounded values (rounded to 12 significant digits). A series whose values are all equal has MR-bar 0, UCL and LCL equal to X-bar, and no flagged point. Numbers in the labels are rounded to at most 4 decimals with trailing zeros removed; the rounding is for display only.

- The individuals chart has a vertical axis whose range is a documented deterministic nice range covering every valid value and both limits, a solid line with a marker at each valid point (broken at every point not plotted), a dashed centre line labelled "X-bar = n", dashed limit lines labelled "UCL = n" and "LCL = n" in a column at the right of the plot, a distinct marker (a ring) with the word "outside" beside each flagged point, a thin bracket under the horizontal axis spanning the baseline points, and the point labels on the horizontal axis (long labels wrap at spaces, and the slot grows to the longest word; no label is hidden). Under it the moving-range chart has its own vertical axis from 0, a marker and a solid line for every moving range between consecutive valid points (not only baseline ones; each is plotted at the later point), and a dashed line labelled "MR-bar = n". It has NO upper limit in version 1. A caption reads "n points, b in the baseline, k outside the limits". A flagged point is drawn and counted in the caption only: it is NOT a diagnostic. With fewer than 2 baseline points nothing is computed (no X-bar, no MR-bar, no limits) and the points are drawn alone. A spc_baseline that is not valid computes nothing either (the profile does not fall back to all points).

- DDN-SPC-VALUE: a value that is present but is not a finite number is an error; a point with no value is a warning. DDN-SPC-BASELINE: spc_baseline present but not a whole number of at least 2, or larger than the number of valid points, is an error (and no limits are computed); fewer than 2 valid points in the baseline, so that no limits can be computed, is a warning while drafting and an error in a review. DDN-SPC-EMPTY (warning): no points. DDN-SPC-DUPLICATE (warning): two points with the same label (ignoring case and the spaces at the ends). There is no diagnostic about the number of points, the shape of the data or stability, and no diagnostic for a flagged point. Not in version 1: other chart families (X-bar and R, p, c, u), automatic baseline selection, Western Electric or Nelson rule suites, the moving-range upper limit, capability indices, sub-grouping, phases or recalculated limits, specification limits, dates parsed from labels.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "spc.chart@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the unit and, if wanted, the spc_baseline in the view; create one object for each measurement in order with its label, value and an optional note.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- other chart families (X-bar and R, p, c, u)

- automatic baseline selection

- Western Electric or Nelson rule suites

- the moving-range upper limit

- capability indices

- sub-grouping

- phases or recalculated limits

- specification limits

- dates parsed from labels

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/spc-chart-1.html). Current contract: `ddn-next-1`, utility API 1.0.

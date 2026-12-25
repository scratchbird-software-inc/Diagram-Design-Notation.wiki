[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# burndown.chart@1

Burndown chart: the work remaining on each day of a sprint, drawn as a line of points against an ideal line the author supplies, from numbers the author wrote. A labelled vertical axis starts at 0 and rises to a nice maximum chosen from the largest written number; the day labels stand on the horizontal axis in written order, evenly spaced; the remaining series is a solid line with a point and its number at each day, the ideal series is a dashed line, a small legend names them and a caption gives the number of days. Nothing is computed: no forecast, no velocity, no trend line, no projected finish date, no ahead or behind verdict, no interpolation of a missing day, and the ideal line is the author's own numbers, never derived.

graph projection Burndown chart

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-burndown-chart-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view option unit (text, optional) is the label of the vertical axis, for example "story points", drawn as written above the axis. The view option sprint (text, optional) is a label for the sprint, drawn as written at the left of the header row. Neither is ever computed. There is no other view option. The view title is the normal view title.

- Each day is an element with the role object and x_burndown.day (the label shown on the horizontal axis as written, text or a number, never parsed as a date or a number), x_burndown.remaining (a number, the work remaining at the end of that day, as the author wrote it) and x_burndown.ideal (a number, the author's own ideal-line value for that day, optional). The days are plotted in the order written, evenly spaced. A day with no remaining (a day still to come) is not plotted and is not an error; a day whose remaining is present but is not a finite number, or is negative, is not plotted and is the error DDN-BURNDOWN-NUMBER. Nothing is interpolated: a day that is not plotted leaves a gap in the line. Elements with the role note stand to the right.

- The vertical axis starts at 0 and ends at a nice maximum chosen from the largest valid number written (remaining or ideal): the step is the smallest of 1, 2 or 5 times a power of ten for which at most 5 steps reach the largest number, and the maximum is the step times the number of steps (a chart with no valid number, or only zeros, has the step 1 and the maximum 1). The solid line joins the plotted remaining points of days next to each other; the dashed line joins the ideal values of days next to each other. A caption gives the number of days written, for example "10 days". There is no link and no relation role.

- A day element with no day label is the warning DDN-BURNDOWN-DAY while drafting and an error in a review. A remaining or ideal that is present but is not a finite number, or is negative, is the error DDN-BURNDOWN-NUMBER. A chart with no day elements is the warning DDN-BURNDOWN-EMPTY. Two day elements with the same day label are the warning DDN-BURNDOWN-DUPLICATE. Some days with an ideal and others without is the warning DDN-BURNDOWN-IDEAL (the dashed line would have gaps). There is deliberately no diagnostic about whether the sprint is on track. Not in version 1: any forecast, velocity, trend or projection, a computed ideal line, scope-change markers, a burnup chart, several sprints on one chart, dates parsed from labels.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "burndown.chart@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create one element for each day and set its day label, the work remaining and, if wanted, the ideal value; set the view's unit and sprint label.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- forecast, velocity, trend line or projected finish date

- a computed ideal line

- scope-change markers

- burnup charts

- several sprints on one chart

- dates parsed from labels

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/burndown-chart-1.html). Current contract: `ddn-next-1`, utility API 1.0.

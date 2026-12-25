[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# spag.diagram@1

Spaghetti diagram (initial pack): the paths that people, materials or documents travelled over a calibrated 2D layout such as a floor plan or a yard, as the author drew them. Places stand at the positions and sizes the author gave them; each step is a straight arrow between two places, drawn in the line style and colour of its alternative (for example current and proposed), with its order number on the line. A legend names each alternative. For each alternative a small table under the drawing gives its number of steps, its number of distinct places visited and its total path length: the sum of the straight-line distances between the centres of the two places of each step, in drawing units, times the author's calibration spag_scale when one is written (shown with the unit spag_unit), and in drawing units marked uncalibrated when it is not. A caption gives "p places, a alternatives, s steps". It records the paths the author drew: it never measures real movement, does no indoor positioning, never optimises a route, never names the longest or shortest alternative, never computes a difference or a percentage, and never claims a physical distance without the author's calibration.

graph projection Spaghetti diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-spag-diagram-1)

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

- The view options are spag_unit (text, optional: the name of the length unit as written, for example m), spag_scale (a number, optional: how many of that unit one drawing unit stands for, for example 0.05; it is the author's calibration of the plan) and spag_note (text, optional: drawn as written under the title). They are prefixed because unit, scale, baseline and columns belong to other profiles. When spag_scale is absent no real length is computed or drawn: lengths are in drawing units and the word uncalibrated is written next to them. spag_scale may also be written as text that reads as a number.

- Each place is an element with the role object and x_spag.kind place (optional); its title is the place name, drawn inside a box. It is written at the position the author gives with the ordinary element position (position.x, position.y: the top-left corner, in drawing units) and size (size.width, size.height; 140 by 56 when not written) that every view already supports; the profile adds no placement of its own. A place with no position (both coordinates are needed) is drawn in a row under the plan so that it is still seen, and no length is computed for a step that touches it: the table says how many steps were not measured. An object with an x_spag.kind other than place is not a place and is drawn as written under the diagram. Elements with the role note stand to the right.

- Each step is a connect with the relation role assoc between two places, from the place the path leaves to the place it reaches, with x_spag.kind step (optional), x_spag.path (text: the name of the alternative, for example current; a step with no path belongs to the unnamed alternative, written (unnamed) in the legend and the table), x_spag.order (a whole number that orders the steps within their alternative; a step with no order takes its position among the steps of its alternative in the order written, counted from 1; steps are sorted by that number and keep the order written on a tie) and an optional x_spag.note (text). assoc is used because it is a plain line that claims nothing: the arrowhead and the numbers are drawn by this profile. Alternatives are named by their path text compared ignoring capital letters and extra spaces, and are drawn and listed in the order their first step is written. Each alternative takes the next line style and colour of a fixed sequence of six (solid, dashed, dotted, dash-dot, long dash, dash-dot-dot, each with its own colour; the seventh alternative starts again at the first). A step is a straight line from the facing edge of its first place to the facing edge of its second, ending in an arrowhead, with its order number in a small circle on the line; several steps between the same two places (in either direction) are drawn side by side, 20 drawing units apart.

- The derived values are only these. For each alternative: the number of steps, the number of distinct places the steps start or end at, and the total path length: the sum over its steps of the straight-line distance between the centres of the two places in drawing units, times spag_scale when it is written (shown rounded to 2 decimals with trailing zeros removed, followed by spag_unit when it is written), and in drawing units followed by "drawing units (uncalibrated)" when spag_scale is not written or cannot be read. The table under the drawing lists, for each alternative in the order written: name, steps, places, length. The caption reads "p places, a alternatives, s steps". The longest and shortest alternatives are never named, no difference or percentage between alternatives is computed or drawn, and nothing is called optimal. Every authored text is drawn: what has no place in the picture (step notes, a step or object that is not read, a scene note about places with no position) is drawn as written under the table.

- DDN-SPAG-SCALE: spag_scale written but not a finite number above 0 is an error; a valid spag_scale with no spag_unit, or a spag_unit with no spag_scale, is a warning. DDN-SPAG-KIND (error): an x_spag.kind other than place on an object or other than step on a connect. DDN-SPAG-STEP (error): an x_spag.order that is not a whole number, a step whose end is not a place, a step from a place to itself. DDN-SPAG-ORDER (warning): two steps of one alternative with the same written order, or a path that is broken (a step ends at a place and the next step in order does not start there: "path is broken between steps n and n+1"). DDN-SPAG-DUPLICATE (warning): two places with the same title ignoring capital letters, or the same step twice (the same alternative, the same two places and the same order, next to each other in order). DDN-SPAG-EMPTY (warning): no place, or places but no step. There is deliberately no diagnostic about the number of alternatives and none about uncalibrated lengths beyond the wording of the table. Not in version 1: indoor positioning or tracking data import, curved paths or paths routed around obstacles, automatic route optimisation, distance claims without calibration, time or speed, heat maps, and comparing alternatives numerically.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "spag.diagram@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write spag_scale and spag_unit in the view if the plan is calibrated; create one object for each place and give it a position and size; connect the places in the order the path travelled and set each step's path name, order and note.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- indoor positioning or tracking data import

- curved paths or paths routed around obstacles

- automatic route optimisation

- distance claims without calibration

- time or speed

- heat maps

- comparing alternatives numerically

- naming a longest, shortest or optimal alternative

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/spag-diagram-1.html). Current contract: `ddn-next-1`, utility API 1.0.

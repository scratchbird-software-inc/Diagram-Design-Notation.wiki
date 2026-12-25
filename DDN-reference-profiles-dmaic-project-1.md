[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# dmaic.project@1

DMAIC project: a one-page record of one improvement project: Define, Measure, Analyze, Improve and Control, drawn as a row of five chevrons with what the team wrote under each, and a review gate between neighbouring phases (open or passed, with the reviewer's note as written). An entry of kind measure shows its baseline and target as written. It records a project; it computes no statistics and certifies nothing.

graph projection DMAIC project

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-dmaic-project-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each phase is an element with the role container and x_dmaic.phase: define, measure, analyze, improve or control. The five phases are always drawn left to right as chevrons in that order, whatever order the containers are written in; a container's own title is not drawn. Each entry is an element with the role object written indented under its phase, in the order written; x_dmaic.note is a short text drawn under the entry's title and x_dmaic.kind (artifact, measure, analysis, action or evidence) is drawn as a small word badge. Nothing is inferred.

- A phase may set x_dmaic.gate: open (the default) or passed, and x_dmaic.gate_note (text). The gate of a phase is the review at its end: it is drawn between that phase and the next, as a filled tick when passed and an outlined circle when open, with the note beneath; the gate of Control is not read. An entry of kind measure may set x_dmaic.baseline and x_dmaic.target (numbers) and x_dmaic.unit (text); the drawing shows them as written ("12.5 -> 8 min") with no arithmetic. An entry of kind evidence is drawn with a small evidence mark.

- A container with no phase is a warning while drafting and an error in a review; an unknown phase, two containers for the same phase and an entry in two phases are errors (all DDN-DMAIC-PHASE). An entry in no phase is listed under the picture with the same code. A phase with no entries is the warning DDN-DMAIC-EMPTY. A baseline or target that is not a number is the error DDN-DMAIC-NUMBER. A passed gate while an earlier phase gate is open is the warning DDN-DMAIC-ORDER. A passed gate on a phase with no entry of kind evidence or artifact is the warning DDN-DMAIC-EVIDENCE. Not in version 1: statistical tests, capability indices, sigma levels, certification, several projects on one page, tollgate scheduling.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "dmaic.project@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the five phases and set each one's phase, gate and gate note; add entries under them and set each one's kind and note; on a measure entry set the baseline, target and unit.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- statistical tests

- capability indices

- sigma levels

- automatic Six Sigma certification

- several projects on one page

- tollgate scheduling

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/dmaic-project-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# eightd.report@1

Eight disciplines report: a one-page record of one corrective-action investigation, drawn as eight numbered panels in two rows of four (D1 team, D2 problem, D3 containment, D4 causes, D5 corrective actions, D6 fix and validation, D7 prevention, D8 closure), each with a status (open, active or done) and what the team wrote under it. A cause may be marked verified or not; the drawing counts the disciplines done and the causes verified. It records an investigation; it proves nothing about whether a fix works.

graph projection Eight disciplines report

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-eightd-report-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each discipline is an element with the role container and x_eightd.discipline: d1 (team), d2 (problem), d3 (containment), d4 (causes), d5 (corrective actions), d6 (implementation and validation), d7 (prevention) or d8 (closure). The eight panels are always drawn in two rows of four, in that order, whatever order the containers are written in; a container's own title is not drawn. Each entry is an element with the role object written indented under its discipline, in the order written; x_eightd.note is a short text drawn under the entry's title, x_eightd.owner is drawn as written, and x_eightd.kind (member, fact, containment, cause, action, validation or prevention) is drawn as a small word badge. Nothing is inferred.

- A discipline may set x_eightd.status: open (the default), active or done, drawn as an outlined, half-filled or filled marker. An entry of kind cause may set x_eightd.verified: yes or no (the default), drawn as a mark with the word verified or not verified; it is not read on any other kind. The only derived values are the strip "n of 8 disciplines done" and, in D4, "k of m causes verified" (m counts the entries of kind cause in D4).

- A container with no discipline is a warning while drafting and an error in a review; an unknown discipline, two containers for the same discipline and an entry in two disciplines are errors (all DDN-8D-DISCIPLINE). An entry in no discipline is listed under the picture with the same code. A discipline that is active or done with no entries is the warning DDN-8D-EMPTY. A later discipline that is done while an earlier one is not is the warning DDN-8D-ORDER. D5 with an entry of kind action while D4 has no cause marked verified yes is the warning DDN-8D-CAUSE. D6 done with no entry of kind validation is the warning DDN-8D-VALIDATION: completing the form does not prove the fix worked. D1 with no entry of kind member is the warning DDN-8D-MEMBER. Not in version 1: a D0 emergency-response step, effectiveness statistics, sign-off workflow, cost, several reports on one page, automatic root-cause discovery.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "eightd.report@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the eight disciplines and set each one's discipline and status; add entries under them and set each one's kind, note and owner; on a cause entry set verified.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- D0 emergency-response step

- effectiveness statistics

- sign-off workflow

- cost

- several reports on one page

- automatic root-cause discovery

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/eightd-report-1.html). Current contract: `ddn-next-1`, utility API 1.0.

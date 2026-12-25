[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# pdca.cycle@1

PDCA cycle: a one-page record of one turn of an improvement cycle: Plan, Do, Check (or Study, for PDSA) and Act, drawn as four stage boxes in a loop with arrows between them, each stage listing what the team wrote. A Check or Study entry may carry a measure, a target and an observed value, and shows met or not met. It records one turn; it runs no experiment and computes no statistics.

graph projection PDCA cycle

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-pdca-cycle-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each stage is an element with the role container and x_pdca.stage: plan, do, check or act. The four stages are always drawn as a loop, Plan top left, Do top right, Check bottom right, Act bottom left, with numbers 1 to 4, whatever order the containers are written in; a container's own title is not drawn. The view option variant is pdca (the default) or pdsa; it only changes the third stage's title from Check to Study (the stage value stays check). Each entry is an element with the role object written indented under its stage, in the order written; x_pdca.note is a short text drawn under the entry's title. Nothing is inferred.

- In the Check (Study) stage an entry may set x_pdca.measure (text), x_pdca.target and x_pdca.observed (numbers) and x_pdca.direction (higher, the default, or lower). When it has both numbers the drawing shows met when observed is at least target (direction higher) or at most target (direction lower), and not met otherwise, with the two numbers as written; nothing else is derived or judged. In the Act stage an entry may set x_pdca.decision: adopt, adapt or abandon.

- A container with no stage is a warning while drafting and an error in a review; an unknown stage, two containers for the same stage and an entry in two stages are errors (all DDN-PDCA-STAGE). An entry in no stage is listed under the picture with the same code. A stage with no entries is the warning DDN-PDCA-EMPTY. A Check entry with a target but no observed value, or the other way round, is the warning DDN-PDCA-MEASURE. A target or observed value that is not a number is the error DDN-PDCA-NUMBER. An Act decision that is not adopt, adapt or abandon is the warning DDN-PDCA-DECISION. Not in version 1: several cycles on one page, statistical significance, run or control charts, automatic adopt, adapt or abandon advice, DMAIC and 8D.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "pdca.cycle@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the four stages and set each one's stage; add entries under them and set each one's note; on a Check entry set the measure, target, observed and direction; on an Act entry set the decision; set the view's variant.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- automated causal proof or forcing a single pass

- several cycles on one page

- statistical significance

- run charts and control charts

- automatic adopt, adapt or abandon advice

- DMAIC and 8D

- running experiments

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/pdca-cycle-1.html). Current contract: `ddn-next-1`, utility API 1.0.

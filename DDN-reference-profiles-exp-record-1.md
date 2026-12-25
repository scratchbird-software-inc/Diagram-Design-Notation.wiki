[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# exp.record@1

Experiment record: one or more hypotheses (assumptions the author wants to test); under each hypothesis the experiments run or planned; under each experiment its success criteria and the observations made. A hypothesis may carry the author's own decision (accept, reject or inconclusive), drawn as a badge as written, with the reason in words beneath it. An experiment may show its status (planned, running or done) and its method as written; an observation may show a date and a source as written. A caption gives "h hypotheses, e experiments, c criteria, o observations". It records what the author wrote: it never decides a hypothesis, never computes whether a criterion was met, never claims scientific validity or causal proof and never invents an outcome.

graph projection Experiment record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-exp-record-1)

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

- There are no view options. Each node is an element with the role object and x_exp.kind: hypothesis (an assumption the author wants to test), experiment (something run or planned to test a hypothesis), criterion (a success criterion, written in words as the title) or observation (something seen). x_exp.owner (text as written) and x_exp.note (text) may be set on any node. A hypothesis may set x_exp.decision (accept, reject or inconclusive: the author's own decision, drawn as written in a badge) and x_exp.reason (text as written, drawn beneath the decision). An experiment may set x_exp.status (planned, running or done, shown as written) and x_exp.method (text as written). An observation may set x_exp.date (text as written, never read as a date) and x_exp.source (text). A node with no kind, or an unknown kind, is drawn plain with no kind name. Elements with the role note stand to the right.

- A link is a connect with the relation role assoc, written from the parent to the child: hypothesis to experiment, experiment to criterion, experiment to observation. Each node has one parent. assoc is used (as in the opportunity solution tree) because it is a plain line that points nowhere: the record shows what the author wrote and claims no cause. Several hypotheses may stand on one page, each the root of its own tree. The record is drawn top to bottom with each hypothesis at the top of its tree, one row for each step down, the children of a node in the order their links are written, each parent centred over its children.

- The derived values are the counts of the caption "h hypotheses, e experiments, c criteria, o observations". There is no count of accepted or rejected hypotheses, no evidence strength and no pass or fail for a criterion. Every authored text (titles, owners, notes, decisions, reasons, statuses, methods, dates and sources) is drawn: a card grows to hold it.

- DDN-EXP-KIND: an unknown kind is always an error; a missing kind is a warning while drafting and an error in a review. DDN-EXP-PARENT (error): a node under a wrong kind of parent (an experiment under anything but a hypothesis, a criterion or an observation under anything but an experiment, a hypothesis under anything) or with two parents. DDN-EXP-CYCLE (error): the links go round in a circle. DDN-EXP-DECISION: a decision word other than accept, reject or inconclusive on a hypothesis is an error; a decision on a node that is not a hypothesis is a warning. DDN-EXP-STATUS (warning): a status on a node that is not an experiment, or a status other than planned, running or done. DDN-EXP-OBSERVATION (warning): a hypothesis with a decision whose experiments have no observation beneath them; the message says that a decision is recorded without any observation and that this does not judge the decision. DDN-EXP-CRITERION (warning): an experiment with no success criterion written. DDN-EXP-REASON (warning): a decision with no reason text. DDN-EXP-EMPTY (warning): a hypothesis with no experiment. DDN-EXP-ORPHAN (warning): a node that is not a hypothesis and has no parent. There is deliberately no diagnostic about whether the observations support the decision. Not in version 1: computing criterion outcomes, statistics, significance, sample sizes, causal claims, confidence scores, timelines, links across branches.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "exp.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the hypotheses, experiments, criteria and observations and set each one's kind and owner; connect each node to the node above it; on a hypothesis set the decision and its reason; on an experiment set status and method; on an observation set date and source.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- deciding a hypothesis or judging a recorded decision

- computing whether a criterion was met

- statistics, significance and sample sizes

- claims of scientific validity or causal proof

- confidence scores

- timelines

- links across branches

- inventing an outcome

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/exp-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

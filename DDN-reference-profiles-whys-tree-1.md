[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# whys.tree@1

Why-tree: one problem at the left, and to its right the answers the team gave to "why?", branching where there are competing explanations, with evidence and actions attached. Each why shows its level (1 is the answer to the problem, 2 the answer to that, and so on) and a mark: proposed, supported or rejected. A caption gives the deepest level and the counts of supported and rejected explanations. It records the team's reasoning; it never decides the true root cause and has no fixed depth.

graph projection Five whys

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-whys-tree-1)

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

- Each node is an element with the role object and x_whys.kind: problem (the one problem, drawn at the left), why (an answer to "why?"), evidence (something that supports or refutes an explanation) or action (something to do about an explanation). A node with no kind is a why. x_whys.note is a short text drawn under the title, x_whys.owner is drawn on an action as "Owner: ..." and x_whys.status (proposed, the default, supported or rejected) is read on a why: an outlined mark, a filled tick, or a cross with the title struck through. Nothing is inferred.

- A link is a connect with the relation role assoc, written from the node that is explained to the node that answers it: from the problem to a why, from a why to a why that explains it further (several children are competing explanations), from a why to its evidence or to an action. assoc is used because it is a plain line that points nowhere: the picture records reasoning and claims no cause. The tree is laid out from left to right with the tree layout of the standard; a node with no parent is laid out as a tree of its own.

- The only derived values are the level of each why (the number of whys on the way from the problem to it, itself included: 1 is an answer to the problem, 2 an answer to that, and so on), the deepest level reached (caption "Deepest level: n") and the counts of supported and rejected whys. There is deliberately no depth rule: five levels are not required, and the last answer is not claimed to be the root cause.

- Not exactly one problem is the error DDN-WHYS-PROBLEM (two or more always; none is a warning while drafting and an error in a review). A cycle among the links is the error DDN-WHYS-CYCLE. A node that has two parents, or the problem with a parent, is the error DDN-WHYS-PARENT; a node other than the problem with no parent is the same code, a warning while drafting and an error in a review. A supported why with no evidence child is the warning DDN-WHYS-EVIDENCE. An action whose parent is not a supported why is the warning DDN-WHYS-ACTION. A status on a node that is not a why is the warning DDN-WHYS-STATUS. Not in version 1: automatic root-cause suggestion, ranking or scoring of explanations, links between several trees, cause categories as in a fishbone (a different profile), time ordering.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "whys.tree@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the problem, the whys, their evidence and the actions and set each one's kind; connect each answer to the node it explains; on a why set the status; on an action set the owner; add a note to any node.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- automatic root-cause suggestion

- ranking or scoring of explanations

- links between several trees

- fishbone or cause-effect categories

- time ordering

- a required number of levels

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/whys-tree-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# git.history@1

Git history (commit graph): one lane per branch, commits in source order left to right, each joined to the previous commit on its branch, branch-off and merge arrows between lanes, and tags. Drawn history only: nothing reads a repository.

graph projection Git commit graph

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-git-history-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object | object | Not allowed |

## Profile verification

- Commits (object) are drawn in source order left to right, one lane per branch: x_git.branch, or the view option main_branch (default "main") when absent. Lanes are ordered by first appearance, the main branch first. Each commit is joined to the previous commit on its branch.

- assoc connectors are branch-off and merge arrows between lanes (open arrowhead at the target): a connector into the first commit of a branch is drawn down then along its lane; any other is drawn along the source lane then across. x_git.tag is drawn as a label above the commit.

- A connector whose target comes before its source gives warning DDN-GIT-ORDER. Notes are drawn beside the graph.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "git.history@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create commits in order, set each one's branch and tag, and connect branch-offs and merges.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- reading a repository

- commit hashes and dates

- rebase and cherry-pick marks

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/git-history-1.html). Current contract: `ddn-next-1`, utility API 1.0.

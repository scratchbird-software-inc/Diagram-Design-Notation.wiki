[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# retro.board@1

Retrospective board: the prompts the team used, the contributions made against them, the themes grouped from those contributions and the improvement actions with owners and later follow-through, as the team wrote them down. A header band carries the sprint label as written; four columns, "Prompts", "Contributions", "Themes" and "Actions", list their entries in the order written as cards. An action card shows its status and owner as written, a link from a contribution to the prompt it answers or the theme it was grouped into, or from a theme to an action, is drawn as a plain line between the two cards, and a caption gives "p prompts, c contributions, t themes, a actions (d done)". It records what the team wrote down: it never claims anything about the team's psychological safety, an author marked anonymous is only labelled anonymous (never treated as cryptographically anonymous), and it has no score, no mood measure and no participation rate.

graph projection Retrospective

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-retro-board-1)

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

- The view option sprint (text, optional) is a label for the sprint, drawn at the right of the header band exactly as written, for example "Sprint 7", and is never computed. There is no other view option and no check on it.

- Each entry is an element with the role object and x_retro.kind: prompt (a question the team used), contribution (what a person wrote against a prompt), theme (a group of contributions) or action (an improvement the team agreed). x_retro.note (text) is drawn in small type; x_retro.author (text, read on a contribution) is drawn as written, and the author-chosen word anonymous is drawn as written and nothing more: it is a label and never a guarantee. On an action, x_retro.owner (text), x_retro.due (a date as text, never computed), x_retro.status (open, done or dropped, the author\'s own words) and x_retro.followup (text recording what happened later) are drawn exactly as written. Nothing is inferred or computed. An entry with no kind, or with a kind that is none of the four, is drawn in an extra column "Unsorted" after the four.

- A link is a connect with the relation role assoc, written from a contribution to the prompt it answers, from a contribution to the theme it was grouped into, or from a theme to the action it led to. assoc is used, as in the daily and review profiles, because it is a plain line that points nowhere: the board records what the author wrote and claims no cause and no flow. A link from an action to a contribution (or any other pair or direction) is not allowed. The columns list their entries in the order written; the only derived values are the number of entries in each column ("n entries") and the caption "p prompts, c contributions, t themes, a actions (d done)", where d counts the actions whose status is done as written.

- A missing x_retro.kind is the warning DDN-RETRO-KIND while drafting and an error in a review; a kind that is not prompt, contribution, theme or action is always the error DDN-RETRO-KIND. A status on an entry that is not an action, or a status other than open, done or dropped, is the warning DDN-RETRO-STATUS. A link that is not contribution to prompt, contribution to theme or theme to action is the error DDN-RETRO-LINK. An action whose status is open and that has no owner is the warning DDN-RETRO-OWNER. An action whose status is done and that has no followup text is the warning DDN-RETRO-FOLLOWUP (claimed done without a recorded follow-up). A theme with no contribution linked into it is the warning DDN-RETRO-THEME. There is deliberately no diagnostic about anonymity, participation or the number of contributions. Not in version 1: any anonymity guarantee, safety or mood scoring, voting, time arithmetic from due, scheduling retrospectives, several sprints on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "retro.board@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the prompt, contribution, theme and action entries and set each one's kind and note; on a contribution set the author; on an action set the owner, due date, status and follow-up; connect a contribution to a prompt or a theme and a theme to an action; set the view's sprint label.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- any anonymity guarantee

- safety or mood scoring

- voting

- time arithmetic from due

- scheduling retrospectives

- several sprints on one page

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/retro-board-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# rbac.record@1

Role-based access record (initial pack): a record of the roles an author lists, who holds each role, the resources, and the actions each role is recorded as permitted or denied on each resource. A header band holds the name of the record, the scope as written and a note. A roles list follows (a number R1, R2, then the role, who holds it one on each line and the roles it is recorded as inheriting from), then a matrix whose rows are the roles and whose columns are the resources, both in the order written; each cell draws the grants recorded for that role and resource as small chips (white with a coloured outline and a dot for allow; a filled square and the word deny for deny). Grants that name no role or no resource of the record are drawn under the heading Grants not placed. A caption gives the counts. The record only writes down what the author wrote: it never evaluates, grants, enforces or tests access, never works out effective permissions (an inheritance is drawn as recorded and never resolved), and never judges whether the arrangement is safe.

graph projection Role-based access

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-rbac-record-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are rbac_record (text: the name of the record exactly as written; required), rbac_scope (text: the system or area covered, as written; optional) and rbac_note (text; optional). All three are prefixed so that they cannot be mistaken for another profile's options. An element is an object with x_rbac.kind role, resource or grant. A role is drawn in the roles list in the order written and numbered R1, R2, R3: its title is the role as written, x_rbac.id is text as written, x_rbac.holders is a list separated by semicolons of who holds the role (as written, never resolved to real accounts), x_rbac.inherits is a list separated by semicolons of role titles the role is recorded as inheriting from, and x_rbac.note is text as written. A resource is a column of the matrix in the order written and numbered S1, S2, S3: its title is the resource or area as written, x_rbac.id and x_rbac.note are text as written. A grant is recorded in one cell of the matrix: its title is a short description as written, x_rbac.role is text matched to a role title, x_rbac.resource is text matched to a resource title, x_rbac.actions is a list separated by semicolons of the fixed lowercase words read, write, delete, admin, approve and none, x_rbac.effect is allow or deny (missing means allow) and x_rbac.note is text as written. Two texts are matched when they are equal ignoring capital letters and spaces at both ends; the first role or resource with that title is the match. A grant whose role or resource matches no element is listed under the heading Grants not placed as written text and is placed in no cell. Each cell of the matrix draws, for every grant recorded for that role and resource in the order written, one chip for each action (the word of the action; for a deny grant a filled square in place of the dot and the prefix deny), then the title and the note of the grant as written; two grants for the same role and resource stand in the same cell, and the cell is left empty when there is no grant. An inheritance is drawn as inherits: and the titles as recorded; it is never resolved into permissions. The only derived values are the matrix placement, the numbers R1 and S1 and the caption r roles, s resources, g grants: a allow, d deny; h holders written (the count of holders items written, zero counts shown; a grant with an effect that is neither allow nor deny is counted in g only). Every authored text is drawn; nothing is cut. An element with no kind or an unknown kind is listed under a last heading. No effective permission is calculated, no risk or power score exists.

- DDN-RBAC-RECORD: no rbac_record is a warning while drafting and an error in a review. DDN-RBAC-KIND: an unknown kind is an error; a missing kind is a warning while drafting and an error in a review. DDN-RBAC-ACTION (error): an action word that is not one of read, write, delete, admin, approve, none; (warning): none written with another action, or a grant with no action. DDN-RBAC-EFFECT (error): an effect other than allow or deny. DDN-RBAC-ROLE (warning): a grant that names no role, or a role that matches no role element. DDN-RBAC-RESOURCE (warning): a grant that names no resource, or one that matches no resource element. DDN-RBAC-INHERIT (warning): an inherits title that matches no role; a role that inherits from itself; roles that inherit from each other in a cycle (reported once for each cycle). DDN-RBAC-CONFLICT (warning): an allow grant and a deny grant for the same role, resource and action (recorded both allow and deny). DDN-RBAC-DUPLICATE (warning): two roles, or two resources, with the same title ignoring capital letters and spaces at both ends. DDN-RBAC-HOLDERS (warning): a role with no holders. DDN-RBAC-EMPTY (warning): no role. No diagnostic is made about how powerful a role is. Not in version 1: effective-permission resolution, policy evaluation or simulation, attribute-based or conditional rules, identity federation, trust boundaries between accounts or tenants, session or time limits, audits of real systems, any claim of least privilege.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "rbac.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the record in the view as rbac_record, the system or area as rbac_scope (and rbac_note if it applies); create one object for each role (kind role, with holders and inherits), one for each resource and one for each grant in the order you want them shown, with kind, role, resource, actions (read, write, delete, admin, approve or none) and effect (allow or deny).

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- effective-permission resolution

- policy evaluation or simulation

- attribute-based or conditional rules

- identity federation

- trust boundaries between accounts or tenants

- session or time limits

- audits of real systems

- any claim of least privilege

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/rbac-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# sipoc.table@1

SIPOC table: a one-page table that sets the boundary of a process before its detail is drawn: five fixed columns (Suppliers, Inputs, Process, Outputs, Customers), the entries the author wrote in each, the process as a short numbered chain of steps with the events that start and end it, and optional links between entries of adjacent columns. It records; nothing is inferred and no process is run or measured.

graph projection SIPOC table

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sipoc-table-1)

## Primary palette

[`container`](DDN-reference-roles-container) [`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`assoc`](DDN-reference-roles-relation-assoc)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `assoc` | object | object | Allowed |

## Profile verification

- Each column is an element with the role container and x_sipoc.column: supplier, input, process, output or customer. The five columns are always drawn left to right in that order with the headings Suppliers, Inputs, Process, Outputs and Customers; the order the containers are written in does not matter and a container's own title is not drawn. Each entry is an element with the role object written indented under its column, in the order written; x_sipoc.note is a short text drawn under the entry's title. Nothing is inferred.

- The Process column is drawn as a chain of numbered steps, top to bottom, in the order written. The view options starts_when and ends_when (text, optional) are drawn as small captions above and below the chain. A container with no column is a warning while drafting and an error in a review; an unknown column, two containers for the same column and an entry in two columns are errors (all DDN-SIPOC-COLUMN). An entry in no column is listed under the table with the same code. A column with no entries is the warning DDN-SIPOC-EMPTY. A process of fewer than 3 or more than 8 steps is the warning DDN-SIPOC-STEPS.

- A link is an assoc connector between two entries; version 1 draws a link only between entries of adjacent columns (Suppliers and Inputs, Inputs and Process, Process and Outputs, Outputs and Customers). Any other link, or a link with an end that is in no column, is the warning DDN-SIPOC-LINK and is not drawn. Not in version 1: swim lanes or step flow (use a flow or BPMN diagram), measures or targets, customer requirements, several processes on one page.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "sipoc.table@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create the five columns and set each one's column; add entries under them and set each one's note; set the view's starts_when and ends_when; join entries of adjacent columns with a link.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- swim lanes and detailed step flow

- measures and targets for outputs

- customer requirements capture

- several processes on one page

- links between columns that are not adjacent

- a complete process execution or quality-management system

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/sipoc-table-1.html). Current contract: `ddn-next-1`, utility API 1.0.

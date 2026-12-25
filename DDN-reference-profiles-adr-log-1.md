[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# adr.log@1

Architecture decision log (initial pack): each decision as a record card in the order written, with its number, title, status, date, and the sections Context, Decision, Alternatives, Rationale and Consequences that the author wrote, and supersession links from a newer record to the older one it replaces. A header band holds the name of the log as written. A caption gives "n records: a accepted, p proposed, r rejected, d deprecated, s superseded". It records what the author wrote: it never decides architecture, never edits a historical record (a changed decision is a new record that supersedes the old one, which stays as written), and never says that a decision is good.

graph projection Architecture decision record

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-adr-log-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Relationship roles

[`sysml.trace`](DDN-reference-roles-relation-sysml-trace)

Legal endpoints

| Relation | Source roles | Target roles | Self relation |
| --- | --- | --- | --- |
| `sysml.trace` | object | object | Allowed |

## Profile verification

- The view options (both text) are adr_log (the name of the log exactly as written, drawn in a header band; required) and adr_note (optional text drawn in the band under the name). Both are prefixed: log and note are free as option names, but note is also the name of a role and of metadata fields. Each record is an element with the role object and optional x_adr metadata, all as written: number (text, or a number: drawn as its digits), status (one of the lowercase words proposed, accepted, rejected, deprecated, superseded), date (text, never read as a date), context, decision, rationale, consequences (free text) and alternatives (a text of items separated by semicolons). The title of the element is the short title of the decision. Elements with the role note stand to the right.

- Records are drawn as cards stacked top to bottom in the order written. A card holds a coloured chip with the status word, the number, the title, the date, and then the sections Context, Decision, Alternatives, Rationale and Consequences, each only when it was written (a missing field is absent, never invented). The alternatives are split at every semicolon, each item trimmed, empty items dropped, and each is drawn on its own line with a bullet. A record with no number is drawn without one and is named by its title in the list. Cards grow with their content; every authored text is drawn.

- A supersession link is a connect with the relation role sysml.trace written from the NEWER record to the OLDER record it replaces, and is read "newer supersedes older". Links are processed in the order written; a link is dropped (not drawn, not counted, an error DDN-ADR-SUPERSEDE) when an end is not a record, when it joins a record to itself, or when it would close a cycle among the links already kept; the same link written twice is drawn and counted once. Kept links are numbered from 1; each is an arrow in a column to the left of the cards, from the newer card to the older one, with a number badge, and a numbered list under the caption gives each as "n. ADR-012 supersedes ADR-004" (the number of each record, or its title when it has none). There is no ordering rule: the newer record may stand above or below the older one.

- The only derived values are the caption "n records: a accepted, p proposed, r rejected, d deprecated, s superseded" (a count of zero is left out; a record whose status is missing or not one of the five words is counted in n only; with no known status the caption is just "n records"; "1 record") and the numbers of the links. There is no judgement of quality, count or age of decisions.

- DDN-ADR-LOG: no log name is a warning while drafting and an error in a review. DDN-ADR-STATUS: an unknown status word (or the right word in other capitals) is an error; a missing status is a warning while drafting and an error in a review. DDN-ADR-FIELD (warning): an accepted, rejected, deprecated or superseded record with no decision text; a record with no context. DDN-ADR-SUPERSEDE (error): a link to or from something that is not a record, from a record to itself, or that closes a cycle; (warning, kept links only) a record that a link supersedes whose status is not superseded, and a record with the status superseded that no link supersedes. DDN-ADR-DUPLICATE (warning): two records with the same number text (compared ignoring capital letters and extra spaces), or the same link written twice. DDN-ADR-EMPTY (warning): no record. Not in version 1: any decision-making or recommendation, editing history in place, approvals as authority, date arithmetic, linking decisions to code or components (use other profiles), templates other than the five sections.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "adr.log@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the log name in the view; create one object for each decision in the order written, with its title, number, status, date and the sections that apply (alternatives separated by semicolons); when a decision is replaced, write a NEW record and connect it to the old one as its supersession (newer to older); the old record stays as written.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- AI deciding architecture or editing historical decisions in place

- recommending or judging a decision

- approvals as authority

- date arithmetic

- linking decisions to code or components

- templates other than the five sections

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/adr-log-1.html). Current contract: `ddn-next-1`, utility API 1.0.

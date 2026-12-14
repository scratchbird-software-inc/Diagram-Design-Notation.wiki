[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# railroad.syntax@1

Railroad (syntax) diagrams: each grammar rule (rr.rule) drawn as a track from its EBNF-style syntax expression. Drawn only: nothing parses input with the grammar.

graph projection Railroad (syntax) diagram

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-railroad-syntax-1)

## Primary palette

[`rr.rule`](DDN-reference-roles-rr-rule)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each rule (rr.rule) is drawn as a track from its properties.syntax expression: 'text' terminals in rounded boxes, rule names in square boxes, juxtaposition for sequence, | for choice (parallel branches), ? optional (a bypass), * zero or more and + one or more (a loop back), ( ) grouping. Rules are stacked in source order.

- A syntax error gives error DDN-RR-SYNTAX; a name that is not a rule in the view gives warning DDN-RR-UNKNOWN. A rule without syntax is drawn as an empty track.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "railroad.syntax@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create rules and write each rule's syntax expression.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- parsing input

- generating parsers

- grammar analysis

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/railroad-syntax-1.html). Current contract: `ddn-next-1`, utility API 1.0.

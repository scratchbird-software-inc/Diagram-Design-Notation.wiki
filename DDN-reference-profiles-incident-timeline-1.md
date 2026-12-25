[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# incident.timeline@1

Incident timeline: a one-page record of an incident as the people involved wrote it: what was happening, when, what was tried and what is still open. Entries are placed in time order with their kind, who, state and runbook; a summary counts entries, the time from detection to mitigation and to resolution, and the open actions and hypotheses. It records; it executes nothing and asserts no cause.

graph projection Incident timeline

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-incident-timeline-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- Each entry is an element with the role object (a note is a note). It sets x_incident.time (a date and time, ISO 8601, required), x_incident.kind (detected, update, hypothesis, action, mitigated or resolved), and may set x_incident.who (text), x_incident.state (for a hypothesis: open, confirmed or rejected; for an action: open or done) and x_incident.runbook (text only: a runbook name or address, never followed or fetched). The view options severity, status, impact and lead are plain text shown in the header.

- Entries are drawn in time order, ties in the order written. A time that is written but cannot be read is the error DDN-INCIDENT-TIME; a missing time is an error in a review and a warning while drafting. A mitigated or resolved entry earlier than the first detected entry is the warning DDN-INCIDENT-ORDER. A missing or unknown kind is the error DDN-INCIDENT-KIND in a review and a warning while drafting. A hypothesis or an action with no state is the warning DDN-INCIDENT-STATE. A timeline with no detected entry is the warning DDN-INCIDENT-NOBEGIN.

- The summary strip states only the number of entries, the whole minutes from the first detected to the first mitigated and to the first resolved entry (n/a when either is missing), and the numbers of open actions and open hypotheses. Nothing else is derived: no cause, no fault, no service-level judgement.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "incident.timeline@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Create entries and set each one's time, kind, who, state and runbook; set the view's severity, status, impact and lead.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- postmortem and causal claims (C110)

- problem records (C111)

- service requests (C112)

- live monitoring feeds (C113)

- paging

- automatic remediation

- links that are followed

- time-zone conversion

- service-level judgement

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/incident-timeline-1.html). Current contract: `ddn-next-1`, utility API 1.0.

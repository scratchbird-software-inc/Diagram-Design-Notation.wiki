# Decision tables

## 1. What it is

A decision table is a grid of rules: **when** these conditions hold, **then** do these actions. Each row is one rule; the columns are the inputs it checks and the outputs it sets. Feed it a situation and exactly the right rows light up.

![A decision table: rules with when-conditions and then-actions, hit policy unique](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/decision-rules-1.svg)

## 2. What it's for

Decision tables tame **business rules** — the "if the member is staff, no fine; if it's late more than a week, five dollars" logic that otherwise lives scattered across code, a policy PDF, and Brenda's memory. Written as a table, the rules become *checkable*: are there gaps (a case no rule covers)? Contradictions (two rules, two answers)? A flowchart can draw the same logic, but past three conditions it becomes a hedge maze — the table keeps every rule one line long.

## 3. Why this one and not another one

- **Table vs flowchart:** [flowcharts](Diagrams-Flowcharts) show *sequence*; decision tables show *parallel conditions*. "First this, then that" → flowchart. "Whichever conditions match" → table.
- **Table vs state machine:** rules depend only on the *inputs right now* (table) vs on *what happened before* ([states](Diagrams-States)).
- **Table vs prose:** a policy paragraph hides gaps; a table's empty input combinations are math, findable by a machine. DDN actually checks them (see hit policy below).
- **Table vs code:** the table is readable by the people who *own* the rules — and in DDN it's also executable (`evaluateDecision` runs it), so documentation and behaviour can't drift.

## 4. Example use cases

- **Quality disposition:** severity × score → quarantine / release / inspect, with an audit flag ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) — "14 / Disposition policy").
- **Library fines:** member type × days late → fine and renewal (the example below).
- **Shipping rates:** destination × weight → price tier.
- **Insurance eligibility:** age × coverage → approve / refer / decline.

## 5. Meet the symbols

**The inputs.** Declared up front with types and allowed ranges: `inputs: [{ key: "member", type: "enum", values: [...] }, { key: "days_late", type: "number", min: 0, max: 90 }]`. Declaring the domain is what lets the table check *completeness* — it knows every case that could exist.

**The rule row.** One object per rule: `x_rule: { when: {...}, then: {...} }`. Conditions use operators — `eq` for exact matches, `interval` for number ranges (with open/closed ends, so "under 7 days" and "7 or more" tile perfectly). The `then` sets the outputs.

**The hit policy.** The rule for rules: `hit_policy: "unique"` means *exactly one row may match any case* — no overlaps allowed. Other policies exist for other temperaments (first match wins, collect all), but unique is where decisions stay unambiguous.

**Coverage.** `coverage: "complete"` declares "every possible case is handled". Together, unique + complete means the table is a *function*: one answer for every input, no gaps, no fights. DDN analyses this for real (within a declared `analysis_budget`) and tells you which combination you forgot — that's a review no prose policy survives.

**The outputs.** Named columns (`outputs: ["fine", "renew"]`) so every rule promises the same shape of answer.

## 6. Make it yourself

A library late-return policy: three rules, one answer per case. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.decision.library";

// Library fines as a decision table: every rule is a row, every case lands
// on exactly one row (hit policy: unique).
data rules {
    object staff "Staff member" { kind: "rule.row"; x_rule: { when: { member: { op: "eq", value: "staff" } }, then: { fine: 0, renew: true } }; }
    object short "Member, under a week late" { kind: "rule.row"; x_rule: { when: { member: { op: "eq", value: "member" }, days_late: { op: "interval", min: 0, max: 7, upper_closed: false } }, then: { fine: 0, renew: true } }; }
    object long "Member, a week or more late" { kind: "rule.row"; x_rule: { when: { member: { op: "eq", value: "member" }, days_late: { op: "interval", min: 7, max: 90 } }, then: { fine: 5, renew: false } }; }
}

view fine_policy "Late returns / decision table" {
    data: [@rules];
    projection { kind: decision; profile: "decision.rules@1"; records: [@rules.staff, @rules.short, @rules.long]; inputs: [{ key: "member", type: "enum", values: ["staff", "member"] }, { key: "days_late", type: "number", min: 0, max: 90 }]; outputs: ["fine", "renew"]; hit_policy: "unique"; coverage: "complete"; }
    select: [@rules.staff, @rules.short, @rules.long];
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the disposition policy live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore)

**Gentle next steps:**

1. **Create a gap.** Change the staff rule's value to `"volunteer"` and Apply — coverage now fails and names the unhandled case (`member: staff`). The table just audited itself.
2. **Create an overlap.** Change `max: 7` in the second rule to `upper_closed: true` — now day 7 matches two rows and the unique policy complains. Interval endpoints are where rule bugs live.
3. **Add a rule.** "Member, book is a reserved bestseller → no renewal regardless." Which inputs does it need? (Maybe a third input — and then the gap analysis gets really useful.)

**Common mistakes:**

- **Boundary double-counts.** `max: 7` closed in one row and `min: 7` in the next means day 7 hits both. Open one end — the `upper_closed` flag exists for exactly this.
- **The forgotten default.** Without coverage analysis, "everyone else → review" is the row that gets dropped. Declare `coverage: "complete"` and let the check find your missing row.
- **Rules that need history.** "If they were late twice last year…" is not a decision table input; that's a [state](Diagrams-States) or data problem. Tables decide from *this* case alone.
- **Eleven inputs.** Every input multiplies the case space. Past four or five, split the decision into staged tables.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [concept & model kinds](Ref-Kinds-Concept) · [evidence & documentation kinds](Ref-Kinds-Evidence) · [annotation relations](Ref-Relations-Annotation) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts — decisions and loops](Diagrams-Flowcharts-Decisions) · [Matrices](Diagrams-Matrices) · [State machines](Diagrams-States) · [Statistical charts](Diagrams-Charts-Statistical)

---

Applies to DDN 0.7.x.

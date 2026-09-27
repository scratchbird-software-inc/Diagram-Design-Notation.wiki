# DMN decision requirements diagrams

DMN (Decision Model and Notation) is the OMG standard for business decisions. It has two halves: the **decision requirements diagram** (DRD) — a map of which decisions exist, what they need, and who governs them — and the **decision logic** (usually decision tables) behind each node. DDN covers both: the DRD notation through the `dmn.drd@1` profile, and the logic through the existing [decision tables](Diagrams-Decision-tables), which a decision node points at directly.

![A DMN decision requirements diagram rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/dmn-drd-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Decision** — a plain rectangle: a question the business answers ("Route claim"). A `↗ ref` badge means it is wired to a decision-table view — open that view to see the actual rules.
- **Business knowledge model** — the rectangle with the two clipped corners: reusable decision know-how (a fee schedule, a scoring formula's *table*).
- **Input data** — the rounded rectangle: the raw facts decisions read.
- **Knowledge source** — the dog-eared document: the policy manual or regulation that has *authority* over a decision.
- **Decision service** — the rectangle with the band under its name: a decision published as a reusable service.

## The three connectors

- **Information requirement** — solid line, filled arrow: data or a sub-decision a decision reads.
- **Knowledge requirement** — dashed line, open arrow: a BKM a decision (or another BKM) calls on.
- **Authority requirement** — dashed line with a small open circle: the knowledge source or decision that governs the target.

## Decision tables, hit policies and the completeness cell

The table engine behind the DRD checks every rule combination it can reach (bounded analysis — it proves coverage and overlap over your declared domains, or says honestly that it could not). Alongside the original `unique` / `first` / `collect` policies, tables accept the rest of the DMN label set — `priority`, `any`, `output_order`, `rule_order`, `aggregation` — as **table annotations**: the checks still run, and the label is drawn in the table header. Ordering and aggregation themselves are evaluation, and evaluation is a host application's job, not the notation's. The header also shows the DMN completeness cell: **C+** when full coverage is declared *and* proved, **C−** otherwise. Tables can have several output columns.

## Boxed expressions

Decisions and BKMs can carry boxed expressions — `literal`, `context`, `invocation`, `relation` forms — drawn as text rows inside the node. They are presentation only: DDN shows the text, and never parses or runs it.

## What DMN doesn't do here

**FEEL — the expression language — is out, on purpose.** Expression evaluation is a backend capability: it belongs to host applications (ScratchRobin owns the KEEL engine), never to DDN, the viewer, or the designer. Also excluded: DMN XML file interchange and formal OMG certification. Same boundary as the [UML exclusions page](UML-not-supported) explains.

## Elements & relations used

Every symbol is in the reference: [governance kinds](Ref-Kinds-Governance) · [control relations](Ref-Relations-Control) — or browse the [full element & relation catalogue](Ref-Element-reference). The tables behind the badges: [decision tables](Diagrams-Decision-tables).

## More like this

- [Decision tables](Diagrams-Decision-tables) · [CMMN cases](Diagrams-CMMN) · [BPMN — all four families](Diagrams-BPMN) · [UML — all fourteen families](Diagrams-UML)

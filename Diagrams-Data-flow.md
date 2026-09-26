# Data flow diagrams (DFD)

## 1. What it is

A data flow diagram maps how **information moves** through a system: who hands data in from outside, which processes transform it, where it piles up in storage, and what flows between all of those. Nobody in a DFD makes decisions or follows steps — the only story is *data in motion and data at rest*.

![A Gane–Sarson style DFD with numbered processes, stores and external entities](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/dfd-gane-sarson-1.svg)

## 2. What it's for

A DFD answers the question audits and integrations live on: **"where does this piece of data actually go?"** Draw the flows and the surprises surface — a store nobody reads from (why keep it?), a process with inputs but no outputs (a data black hole), an external party getting data nobody meant to send. It's the diagram of choice for privacy reviews, system boundaries, and figuring out where a new system plugs into old ones.

## 3. Why this one and not another one

- **DFD vs flowchart:** a [flowchart](Diagrams-Flowcharts) shows *doing* — steps, decisions, order. A DFD shows *moving data* — no decisions, no sequence, no loops. If you catch yourself drawing an if, you want a flowchart.
- **DFD vs ER diagram:** an [ER diagram](Diagrams-ERD) is the structure of data *at rest*; a DFD is data *on the road*. Mature projects often have both: the ERD says what's stored, the DFD says how it gets there.
- **DFD vs sequence diagram:** [sequence](Diagrams-Sequence) is one conversation, message by message, in order. A DFD is the whole neighbourhood's traffic at once.
- Two classic shape styles exist — **Gane–Sarson** (rounded processes with number/owner slots, open-ended stores) and **Yourdon–DeMarco** (circle processes) — DDN does both; pick the one your audience grew up with ([Yourdon live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — view "06 / Yourdon-style DFD").

## 4. Example use cases

- **A library desk:** member requests, the check-out process, the loans file and catalogue (the example below).
- **Accounts payable:** supplier invoices matched against receipts, posted to a ledger ([live Gane–Sarson example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — view "05 / Numbered Gane–Sarson-style DFD").
- **A data platform:** capture, transport, transform, store ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/use-cases/11-data-flow.ddn&mode=explore)).
- **Privacy mapping:** where does customer data enter, rest, and leave? The DFD *is* the compliance document.

## 5. Meet the symbols

**The external entity (square/rectangle).** Someone or something *outside* your system that sends or receives data: a member, a supplier, a treasury. Kind `dfd.external`. If it's outside your control, it's an external — and drawing the boundary honestly is half the value.

**The process (rounded box or circle).** Work that transforms data: *Check out book*. Kind `dfd.process`, with a number (`x_diagram: { number: "1.0" }`) so big diagrams stay cross-referenceable. DDN enforces two rules worth internalizing: process numbers must be **unique** (`DDN-PF012`), and every process needs **at least one input and one output** (`DDN-PF013`) — a process with only inputs is where data goes to die, and only outputs is where it's invented from nothing.

**The data store (open-ended box).** Data at rest: a loans file, a ledger. Kind `dfd.store`, numbered too (`D1`, `D2`). Stores aren't processes — nothing *happens* there, data just waits.

**The data flow (labelled arrow).** Named after the *data*, not the action: "Book request", "Due date slip". Kind `dfd.data`. One rule that keeps DFDs honest (`DDN-PF006`): **every flow must touch a process** — no external-to-store shortcuts, because data doesn't teleport; something must move it.

**What you won't find:** decisions, loops, start/end. Their absence is the point — a DFD deliberately says nothing about order or conditions.

## 6. Make it yourself

A complete library check-out DFD. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.dfd.library";

// A tiny library data-flow diagram (Gane–Sarson style):
// who is outside, what processes do, where data rests.
data dfd {
    object member "Member" { kind: "dfd.external"; }
    object checkout "Check out book" { kind: "dfd.process"; x_diagram: { number: "1.0", owner: "Front desk" }; }
    object loans "Loans file" { kind: "dfd.store"; x_diagram: { number: "D1" }; }
    object catalogue "Catalogue" { kind: "dfd.store"; x_diagram: { number: "D2" }; }
    relation f1 "Book request" @member -> @checkout { kind: "dfd.data"; }
    relation f2 "Loan record" @checkout -> @loans { kind: "dfd.data"; }
    relation f3 "Availability" @catalogue -> @checkout { kind: "dfd.data"; }
    relation f4 "Due date slip" @checkout -> @member { kind: "dfd.data"; }
}

view library_dfd "Library check-out / DFD" {
    data: [@dfd];
    projection { kind: graph; profile: "dfd.gane_sarson@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the bigger payable example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore)

**Gentle next steps:**

1. **Add a returns process.** "2.0 — Return book": member brings the book, the loans file gets updated. Two new flows, one new process.
2. **Break a rule on purpose.** Draw a flow straight from `member` to `loans` and Apply — `DDN-PF006` stops you, because data doesn't move itself.
3. **Switch notations.** Change the profile to `"dfd.yourdon@1"` and see the same model in circles. Same truth, different ink.

**Common mistakes:**

- **Flowchart creep.** The moment you write "if overdue…" you're drawing a flowchart in DFD clothing. Keep conditions out; capture them in a [flowchart](Diagrams-Flowcharts) or [decision table](Diagrams-Decision-tables) instead.
- **Labelling flows with verbs.** "Sends" tells you nothing; "Invoice" tells you what travels. Name the data.
- **A store that only gets written.** If nothing reads it, either the diagram is missing a flow or the system is hoarding data. Both are findings.
- **One mega-diagram.** Real systems decompose: process 3 on the overview becomes its own child DFD (3.1, 3.2…). In DDN those are just more views.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [data structure kinds](Ref-Kinds-Data) · [interface & messaging kinds](Ref-Kinds-Interface) · [activity & process kinds](Ref-Kinds-Activity) · [flow relations (data movement)](Ref-Relations-Flow) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [ER diagrams](Diagrams-ERD) · [Architecture (C4)](Diagrams-Architecture) · [Sequence diagrams](Diagrams-Sequence)

---

Applies to DDN 0.7.x.

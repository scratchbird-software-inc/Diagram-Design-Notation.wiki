# ER diagrams (crow's foot)

## 1. What it is

An ER diagram (entity–relationship diagram) is a map of the things a database remembers and how they connect. Each box is a kind of thing the system stores — a Customer, a Purchase. Each line is a relationship — a customer *places* purchases. The little marks at the ends of the lines answer the question everyone asks next: **how many?**

![A crow's-foot ER diagram: Customer, Purchase, Invoice, and Invoice line](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/erd-crowfoot-1.svg)

"Crow's foot" is the name of the most popular marking style — the "many" mark looks like a little three-toed bird foot. You'll also hear "cardinality diagram" or just "ERD".

## 2. What it's for

An ERD's job is to make a database design **discussable**. Before anyone writes a table, the ERD lets the whole team argue about the real questions: Is an invoice part of a purchase, or its own thing? Can a purchase exist without a customer? Get those answers wrong and you'll feel it for years; get them right on a diagram and the fix costs one erased line.

It's also the best "explain the system to a newcomer" picture there is — five minutes with a good ERD beats an hour in the table list.

## 3. Why this one and not another one

- Use a **flowchart** for *doing* steps; use an ERD for *storing* facts. A flowchart says what happens; an ERD says what's remembered.
- Use a **chart** when numbers matter, a **graph/network** diagram when connections matter, and an ERD when *stored things and their counts* matter.
- An ERD answers "how many of these belong to those?" better than any other picture. If that question isn't central, pick another type.

## 4. Example use cases

- **School library:** members borrow books through loans — the example below.
- **Online store:** customers place orders; orders contain line items ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/37-crows-foot-erd.ddn&mode=explore) — the picture at the top of this page).
- **Hockey league:** teams have players; players appear in games; games belong to seasons.
- **Clinic:** patients have appointments; appointments are with doctors; each appointment may produce a prescription.

## 5. Meet the symbols

**The box (entity / table).** One box per kind of stored thing. The top band holds the name; rows below are its **fields** (the columns). In DDN, `kind: table` gives you this shape.

**The key field.** A field marked `key: primary` is the thing's identity — its `customer_id`. In the picture it shows a small key mark. Every table needs one, because "the customer named Sam" stops being funny the day the second Sam signs up.

**The line (relationship).** A line between boxes means "these are connected". The label reads as a verb: Customer —*places*→ Purchase.

**The end marks (cardinality).** This is the heart of the whole diagram. Read the mark *at the far end* of the line:

- **A single bar ( `one` )** — exactly one. Every purchase belongs to exactly one customer.
- **A circle ( `zero` )** — maybe none. A brand-new customer may have placed *zero* purchases.
- **The crow's foot ( `many` )** — any number. One customer can place *many* purchases.
- Combine them: `one`, `zeroone` (none or one), `many` (at least one), `zeromany` (any number including none).

So "Customer —places→ Purchase" with a bar at Customer and a circle-plus-crow's-foot at Purchase reads: *each purchase has exactly one customer; each customer has zero or more purchases.* Two tiny marks, one entire business rule. That's why the diagram earns its place.

**The relationship key (legend).** DDN draws a key beside the diagram restating each relationship in words — marks are compact, words are unambiguous. Both together beat either alone.

**Missing vs null vs undecided.** DDN keeps three "no value" states apart: *missing* (nobody recorded it), *null* (recorded empty on purpose), and *undecided* (not chosen yet). In an ERD this comes up when a field or rule isn't settled — marking it `undecided` is honest in a way leaving it blank is not.

## 6. Make it yourself

Here's a complete school-library ERD — members borrow books through loans. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply, or [try the bigger store example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/37-crows-foot-erd.ddn&mode=explore):

```
ddn "0.5";
module "wiki.erd.library";

// A tiny school-library database, drawn as a crow's-foot ER diagram.
data library {
    object member "Member" {
        kind: table;
        fields {
            field member_id { key: primary; }
            field name;
        }
    }
    object book "Book" {
        kind: table;
        fields {
            field book_id { key: primary; }
            field title;
        }
    }
    object loan "Loan" {
        kind: table;
        fields {
            field loan_id { key: primary; }
            field member_id;
            field book_id;
            field due_date;
        }
    }
    relation borrows "borrows" @member -> @loan {
        kind: ref;
        source_mark: one;
        target_mark: zeromany;
        enforcement: database;
    }
    relation is_of "is of" @book -> @loan {
        kind: ref;
        source_mark: one;
        target_mark: zeromany;
        enforcement: database;
    }
}

view library_erd "School library / crow's-foot ERD" {
    data: [@library];
    projection { kind: graph; profile: "erd.crowfoot@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

The profile `erd.crowfoot@1` is what turns plain boxes into an ERD — it requires the crow's-foot marks, so the diagram can't silently skip the "how many" question.

**Gentle next steps:**

1. **Add a field.** Give `member` a `field joined_on;` line and Apply — the box grows, layout heals.
2. **Add an entity.** Model a `Librarian` who processes loans: one new object, one new relation (`source_mark: one; target_mark: zeromany;` again).
3. **Change the meaning.** What if a loan could exist without a known member (a guest checkout)? Change `target_mark` on `borrows` and watch the mark change. You just had a design discussion with yourself — that's the diagram working.

**Common mistakes:**

- **Leaving off the marks.** A line without cardinality says almost nothing — "these are connected, somehow." The marks are the point.
- **Reading the marks at the wrong end.** The mark sits at the *far* end: it describes how many of *that* box per one of *this* box. Practise on Customer–Purchase until it clicks.
- **Modelling verbs as boxes.** "Borrows" is a relationship, not a thing. If it has no fields of its own, it's probably a line. (Loan *does* have fields — `due_date` — so it earns its box.)
- **No primary key.** Without `key: primary` you can't say which row you mean. Add it first, not later.
- **One giant ERD of everything.** Past ~15 boxes, split by subject area into several views. DDN makes this cheap — same data file, several views.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [concept & model kinds](Ref-Kinds-Concept) · [relational (SQL) kinds](Ref-Kinds-Sql) · [data structure kinds](Ref-Kinds-Data) · [namespace & catalog kinds](Ref-Kinds-Namespace) · [structural relations (cardinality marks)](Ref-Relations-Structural) · [mapping & representation relations](Ref-Relations-Mapping) — or browse the [full element & relation catalogue](Ref-Element-reference).

## Object diagrams at uml.object@2 (B1-061 / RFC-125)

Instance titles (`name : Classifier`) render underlined; slot values are datatype-checked against the classifier (DDN-PJ170); instance links use the new `uml.link` relation with multiplicity end labels. Worked example: [basics/81-uml-remainder.ddn](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-81-uml-remainder.svg).

## More like this

- **[UML — all fourteen families](Diagrams-UML)** · [What DDN doesn't do with UML yet](UML-not-supported)

- [Flowcharts](Diagrams-Flowcharts) · [Charts](Diagrams-Charts)
- [The three parts](Guide-The-three-parts) — why one data file can feed an ERD *and* a flowchart.

---

Applies to DDN 0.7.x.

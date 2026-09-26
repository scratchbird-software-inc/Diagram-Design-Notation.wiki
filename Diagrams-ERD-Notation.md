# ER diagrams — Chen notation, keys and cardinality in depth

This is the second ER page. [The first one](Diagrams-ERD) covered crow's-foot diagrams — the style most database tools draw. This page covers the *other* classic style (Chen notation) and then goes deeper on the ideas both styles share: keys and cardinality.

## 1. What it is

Chen notation is the original ER drawing style, from Peter Chen's 1976 paper. Where crow's foot packs everything into boxes and line-end marks, Chen gives each idea its own shape: **rectangles** for entities, **ovals** for their attributes, **diamonds** for relationships, with numbers on the connecting lines.

![A Chen-notation ER diagram with rectangle entities, oval attributes and a diamond relationship](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chen-basic-1.svg)

## 2. What it's for

Chen notation shines when you're **teaching or thinking**, not documenting a finished database. Because attributes hang off the entity as separate ovals, you can talk about one attribute ("should an order have *one* email or *many*?") without fighting a crowded box. Databases courses use it for exactly this reason: the shapes make you say what everything *is*.

Crow's foot, by contrast, is denser and closer to the final table layout — better for a design review with engineers, worse for a whiteboard argument about what the world looks like.

## 3. Why this one and not another one

- **Chen vs crow's foot:** same ideas, different ink. Pick Chen for early modelling and teaching; pick crow's foot for working with database people. DDN draws both from the same kind of model, so you're never locked in.
- **Chen vs a plain list of fields:** the diagram forces the questions a list lets you dodge — which field is the key? is this attribute single or multi-valued? does this relationship have rules about how many?
- If you only need "what tables exist, roughly", a simple graph view is fine. Chen is for when the *modelling decisions* are the conversation.

## 4. Example use cases

- **Classroom or onboarding:** "here's what an entity, an attribute, and a relationship mean" — the shapes teach.
- **Early design workshops:** sketch customers and orders, argue about attributes ([live Chen example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) — flip to the "11 / Chen binary projection" view).
- **Tricky details:** weak entities (a thing that can't be identified without its owner), composite and derived attributes ([live extended Chen example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) — "18 / Binary Chen details").

## 5. Meet the symbols

**Rectangle — entity.** A kind of thing: Customer, Order. Same idea as the crow's-foot box, minus the rows inside.

**Oval — attribute.** A fact about an entity, hanging off it by a line. This is where Chen gets expressive:

- **Underlined name — key attribute.** The attribute that identifies the thing (`customer_id`). In DDN: `x_chen: { key: true }`.
- **Double oval — multivalued attribute.** The thing can have *several* of these (a customer's email addresses): `x_chen: { multivalued: true }`.
- **Dashed oval — derived attribute.** Computed from other facts (an order's total from its lines), not stored: `x_chen: { derived: true }`.
- **Oval with its own ovals — composite attribute.** An address that splits into street and city.

**Diamond — relationship.** The verb between entities: Customer —〈places〉— Order. Making the relationship a *shape* is Chen's big idea: relationships are things you can point at, name, and even give attributes to.

**The numbers on the lines — cardinality (min, max).** This is the depth part. Chen writes the rule as a pair: *at least this many, at most this many*. "Customer (1,1) — places — (0,many) Order" reads: every order has exactly one customer; a customer places zero or more orders. It's the same story crow's foot tells with bars, circles and feet — just written as numbers. The four usual suspects:

- `(1,1)` — exactly one. No exceptions.
- `(0,1)` — maybe one, maybe none.
- `(1,many)` — at least one, no upper limit.
- `(0,many)` — any number, including none.

**Weak entity (double rectangle) and identifying relationship (double diamond).** Some things don't have their own key — an *Order line* only means something as part of an *Order*. Chen draws the weak entity and the relationship that identifies it with doubled borders. In DDN: `x_chen: { weak: true, owner: @order }` on the entity, plus `partial_key` on its distinguishing field ([see it rendered](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chen-binary-2.svg)).

**Keys, plainly.** A **primary key** is the attribute (or set) that names one row forever. A **partial key** is a weak entity's local name (`line_no` — line 3 *of order 412*). A **foreign key** is just another entity's primary key, borrowed to point with. Chen's notation marks the first two directly on the diagram — which is exactly why it's good for learning what keys *are*.

## 6. Make it yourself

A complete Chen diagram: two entities, a key each, a multivalued and a derived attribute, and one relationship with (min, max) cardinality. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.erd.chen";

// A tiny order model in classic Chen notation: rectangle entities,
// oval attributes, a diamond relationship.
data model {
    object customer "Customer" {
        kind: entity;
        fields {
            field customer_id { x_chen: { key: true }; }
            field name;
            field emails { x_chen: { multivalued: true }; }
        }
    }
    object order "Order" {
        kind: entity;
        fields {
            field order_id { x_chen: { key: true }; }
            field placed_on;
            field total { x_chen: { derived: true }; }
        }
    }
    relation places "places" @customer -> @order {
        kind: assoc;
        x_chen: { from: { min: 1, max: 1 }, to: { min: 0, max: "many" } };
    }
}

view chen_erd "Shop / Chen notation" {
    data: [@model];
    projection { kind: chen; profile: "chen.basic@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the fuller Chen example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/projections/views.ddn&mode=explore) (pick view "11 / Chen binary projection"; it's a multi-file project — that's why it's a tool link, not a paste).

**Gentle next steps:**

1. **Change a cardinality.** Make `places` require every customer to have at least one order (`to: { min: 1, max: "many" }`). Which business does that describe?
2. **Add a weak entity.** Model `Order line` with `x_chen: { weak: true, owner: @order }` and a `partial_key` field — check your work against the [extended example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore).
3. **Same model, other notation.** Rewrite one entity and its relationship as a crow's-foot view (`erd.crowfoot@1`, from [the first ERD page](Diagrams-ERD)) and compare what each style makes obvious.

**Common mistakes:**

- **Forgetting that Chen cardinality reads "across".** The pair at the *Order* end describes how many *orders* per customer. Check against a sentence out loud.
- **Using Chen for a 40-table system.** It sprawls. Teach with Chen, document with crow's foot.
- **Marking everything as a key.** A key is the *smallest* set of attributes that still identifies one row. `name` + `email` is not a key if `email` alone works.
- **Confusing "required" with "key".** Every entity needs a key; not every attribute needs a value. Those are separate decisions, and Chen lets you say each one.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [concept & model kinds](Ref-Kinds-Concept) · [relational (SQL) kinds](Ref-Kinds-Sql) · [structural relations (cardinality marks)](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [ER diagrams (crow's foot)](Diagrams-ERD) · [Decision tables](Diagrams-Decision-tables) · [Matrices](Diagrams-Matrices)

---

Applies to DDN 0.7.x.

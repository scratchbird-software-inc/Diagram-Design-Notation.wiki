# ORM 2 object-role models

ORM 2 (ISO/IEC 19507) models the *facts* of a domain: which things exist, what roles they play in which facts, and what rules constrain them. DDN ships the notation through the `orm.basic@1` profile.

![An ORM 2 fact model rendered by DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/orm-basic-1.svg)

The example opens live in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) (design mode, paste the source) — or read it in the [gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## Meet the symbols

- **Entity type** (solid ellipse) — a kind of thing that has identity: "Customer".
- **Value type** (dashed ellipse) — a kind of value with no identity of its own: "Name". It can carry a **value constraint** — the allowed values printed as `{short, full}`.
- **Fact type** (the row of boxes) — the predicate. Each box is a **role**: "Customer *has / is of* Name". A **bar over a box** means uniqueness (at most one), a **dot at the row's edge** means mandatory (at least one). Three or more boxes make an *n-ary* fact type.
- **Constraint arcs** — dashed «subset» and «equality» arcs between fact types, and the **exclusion** arc ending in a circled X.
- **Objectification** — a fact type framed and named as a thing in its own right ("PriorityOrder").
- **Derivation text** — italic `* where the fact comes from`.

## The rules that get checked

- Roles live on fact types only; value constraints on value types only.
- A fact type needs at least one role box.
- Roles connect to entity or value types, never to other fact types.

## What ORM doesn't do here

ORM2 XMI interchange, formally verifying constraints, and mapping the model to a database schema are out of scope — DDN draws and validates the notation.

## Elements & relations used

Every symbol is in the reference: [concept kinds](Ref-Kinds-Concept) · [data kinds](Ref-Kinds-Data) · [structural relations](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [ER diagrams](Diagrams-ERD) · [UML class diagrams](Diagrams-UML) · [Petri nets](Diagrams-Petri-nets)

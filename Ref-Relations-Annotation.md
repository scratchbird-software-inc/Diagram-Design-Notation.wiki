# Reference — Annotation relations

Annotation relations attach *commentary* to the model: notes, examples, evidence, decisions, open issues. An annotation never changes what the model means — it explains it. Reach for these whenever the diagram needs an honest margin note instead of another fact.

This page lists every **Annotation** relation in DDN — 8 of them. Each shows the line, what it means, and a working example. Relations are declared inside a `data` block: `relation id "label" @from -> @to { kind: …; }`. New to relations? [The three parts](Guide-The-three-parts) explains the model they live in.

Annotation relations are plain lines (no arrow) — a note doesn’t act on anything. No cardinality marks. The note element itself carries the text.

**Routing, bends and crossings.** DDN routes relation lines for you. When a crossing bothers you, prefer a hint over a pin: `route { via: [ … ]; source_side: …; target_side: …; }` nudges a line’s path, and the view’s `layout { crossings: gap | bridge | square_bridge; }` picks how crossings are drawn. A crossing is **never** a connection — only a filled *junction* dot joins lines, and junctions are declared, never guessed. Full list: [Layout and appearance](Guide-Layout-and-appearance).

**On this page:**

- [annotates (`note`)](#annotates-note)
- [illustrates (`example`)](#illustrates-example)
- [supports assertion about (`evidence`)](#supports-assertion-about-evidence)
- [records decision for (`decision`)](#records-decision-for-decision)
- [questions (`issue`)](#questions-issue)
- [tests expectation for (`test`)](#tests-expectation-for-test)
- [appearance of (`appear`)](#appearance-of-appear)
- [Annotates (`flow.annotation`)](#annotates-flowannotation)

---

### annotates (`note`)

![What the “annotates” line looks like](assets/relations/note.svg)

**What it means.** Note to the element it explains. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// annotates (note) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "annotates" @from_side -> @to_side {
        kind: note;
    }
}

view picture "annotates" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### illustrates (`example`)

![What the “illustrates” line looks like](assets/relations/example.svg)

**What it means.** Sample set to the structure or behaviour it illustrates. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// illustrates (example) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "illustrates" @from_side -> @to_side {
        kind: example;
    }
}

view picture "illustrates" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### supports assertion about (`evidence`)

![What the “supports assertion about” line looks like](assets/relations/evidence.svg)

**What it means.** Evidence record to the assertion or object it supports. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// supports assertion about (evidence) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "supports assertion about" @from_side -> @to_side {
        kind: evidence;
    }
}

view picture "supports assertion about" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### records decision for (`decision`)

![What the “records decision for” line looks like](assets/relations/decision.svg)

**What it means.** Decision record to affected model elements. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// records decision for (decision) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "records decision for" @from_side -> @to_side {
        kind: decision;
    }
}

view picture "records decision for" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### questions (`issue`)

![What the “questions” line looks like](assets/relations/issue.svg)

**What it means.** Issue to affected element or unresolved property. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// questions (issue) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "questions" @from_side -> @to_side {
        kind: issue;
    }
}

view picture "questions" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### tests expectation for (`test`)

![What the “tests expectation for” line looks like](assets/relations/test.svg)

**What it means.** Fixture or assertion to the behaviour under test. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// tests expectation for (test) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "tests expectation for" @from_side -> @to_side {
        kind: test;
    }
}

view picture "tests expectation for" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### appearance of (`appear`)

![What the “appearance of” line looks like](assets/relations/appear.svg)

**What it means.** View occurrence to model identity; no second physical object is created. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// appearance of (appear) between two elements.
data demo {
    object from_side "From" { kind: object; }
    object to_side "To" { kind: object; }
    relation shows "appearance of" @from_side -> @to_side {
        kind: appear;
    }
}

view picture "appearance of" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Annotates (`flow.annotation`)

![What the “Annotates” line looks like](assets/relations/flow-annotation.svg)

**What it means.** Annotates. It has no arrowheads — the relation is symmetric in meaning; the label does the talking.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.relations";

// Annotates (flow.annotation) between two elements.
data demo {
    object from_side "From" { kind: "flow.annotation"; }
    object to_side "To" { kind: "flow.start"; }
    relation shows "Annotates" @from_side -> @to_side {
        kind: "flow.annotation";
    }
}

view picture "Annotates" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

# Reference — Evidence & documentation kinds

These kinds are the honest margin notes of a model: notes, samples, fixtures, decisions, open issues, observations. They matter because diagrams lie by omission — an `issue` box says "this is *not* decided yet" in a way a missing box never can.

This page lists every **Evidence** element kind in DDN — 11 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Fishbone](Diagrams-Fishbone) · [Decision tables](Diagrams-Decision-tables). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Note / explanation (`note`)](#note-/-explanation-note)
- [Sample-data grid (`sample`)](#sample-data-grid-sample)
- [Test fixture / expected output (`fixture`)](#test-fixture-/-expected-output-fixture)
- [Decision record (`decision`)](#decision-record-decision)
- [Open question / issue (`issue`)](#open-question-/-issue-issue)
- [Observation / evidence (`observation`)](#observation-/-evidence-observation)
- [Change / migration proposal (`change`)](#change-/-migration-proposal-change)
- [Diagram / saved view (`saved_view`)](#diagram-/-saved-view-saved_view)
- [Extension / unknown-kind fallback (`extension`)](#extension-/-unknown-kind-fallback-extension)
- [Sticky note (`note.sticky`)](#sticky-note-notesticky)
- [Knowledge source (`dmn.knowledgesource`)](#knowledge-source-dmnknowledgesource)

---

### Note / explanation (`note`)

![The Note / explanation symbol](assets/kinds/note.svg)

**What it looks like.** Drawn as a note shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Non-executable explanatory material attached to a model element.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Note / explanation (note) on its own, drawn by the default graph view.
data demo {
    object example "Note / explanation" { kind: note; }
}

view picture "Note / explanation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Sample-data grid (`sample`)

![The Sample-data grid symbol](assets/kinds/sample.svg)

**What it looks like.** Drawn as a sample shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Synthetic, sanitized or observed records with explicit provenance and bindings.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Sample-data grid (sample) on its own, drawn by the default graph view.
data demo {
    object example "Sample-data grid" { kind: sample; }
}

view picture "Sample-data grid" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Test fixture / expected output (`fixture`)

![The Test fixture / expected output symbol](assets/kinds/fixture.svg)

**What it looks like.** Drawn as a sample shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An approved example with explicit assertions; not just an illustrative sample.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Test fixture / expected output (fixture) on its own, drawn by the default graph view.
data demo {
    object example "Test fixture / expected output" { kind: fixture; }
}

view picture "Test fixture / expected output" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision record (`decision`)

![The Decision record symbol](assets/kinds/decision.svg)

**What it looks like.** Drawn as a note shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A recorded design decision, alternatives and rationale.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision record (decision) on its own, drawn by the default graph view.
data demo {
    object example "Decision record" { kind: decision; }
}

view picture "Decision record" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Open question / issue (`issue`)

![The Open question / issue symbol](assets/kinds/issue.svg)

**What it looks like.** Drawn as a note shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An unresolved concern that must not look like an approved design fact.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Open question / issue (issue) on its own, drawn by the default graph view.
data demo {
    object example "Open question / issue" { kind: issue; }
}

view picture "Open question / issue" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Observation / evidence (`observation`)

![The Observation / evidence symbol](assets/kinds/observation.svg)

**What it looks like.** Drawn as a note shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An observed implementation fact with source, timestamp and confidence.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Observation / evidence (observation) on its own, drawn by the default graph view.
data demo {
    object example "Observation / evidence" { kind: observation; }
}

view picture "Observation / evidence" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Change / migration proposal (`change`)

![The Change / migration proposal symbol](assets/kinds/change.svg)

**What it looks like.** Drawn as a note shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An intended transition between identified model states.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Change / migration proposal (change) on its own, drawn by the default graph view.
data demo {
    object example "Change / migration proposal" { kind: change; }
}

view picture "Change / migration proposal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Diagram / saved view (`saved_view`)

![The Diagram / saved view symbol](assets/kinds/saved_view.svg)

**What it looks like.** Drawn as a frame shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A projection of the model, not a duplicate of the represented objects.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Diagram / saved view (saved_view) on its own, drawn by the default graph view.
data demo {
    object example "Diagram / saved view" { kind: saved_view; }
}

view picture "Diagram / saved view" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Extension / unknown-kind fallback (`extension`)

![The Extension / unknown-kind fallback symbol](assets/kinds/extension.svg)

**What it looks like.** Drawn as a note shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A namespaced custom kind rendered with a mandatory label or registered token.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Extension / unknown-kind fallback (extension) on its own, drawn by the default graph view.
data demo {
    object example "Extension / unknown-kind fallback" { kind: extension; }
}

view picture "Extension / unknown-kind fallback" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Sticky note (`note.sticky`)

![The Sticky note symbol](assets/kinds/note-sticky.svg)

**What it looks like.** Drawn as a note.sticky shape in the Evidence family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Free-form workshop sticky note (collaborative whiteboard idiom): a coloured, optionally pinned note with body text only — no name/rows sections.

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables).

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Sticky note (note.sticky) on its own, drawn by the default graph view.
data demo {
    object example "Sticky note" { kind: "note.sticky"; }
}

view picture "Sticky note" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Knowledge source (`dmn.knowledgesource`)

![The Knowledge source symbol](assets/kinds/dmn-knowledgesource.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Knowledge source — a evidence kind..

**Where it shows up.** diagram pages: [Fishbone](Diagrams-Fishbone), [Decision tables](Diagrams-Decision-tables); profiles such as `dmn.drd@1`.

**What you can add.** Everything optional: `source`, `observed_at`, `confidence`, `expected` (for fixtures), `state`, and for samples the required `columns:` / `rows:` grid, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Knowledge source (dmn.knowledgesource) on its own, drawn by the default graph view.
data demo {
    object example "Knowledge source" { kind: "dmn.knowledgesource"; }
}

view picture "Knowledge source" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

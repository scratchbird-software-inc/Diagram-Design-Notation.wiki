# Identity and renaming — why renames are safe

Here's a tiny thing DDN gets very right, and it's worth five minutes because it changes how confidently you edit: **the name you see is not the name that matters.**

## Labels vs identity

Every declaration has two names:

```
object coach "Head coach" { kind: person; }
```

- `coach` — the **id**: the element's actual identity. References (`@coach`, `@team.coach`) point at this.
- `"Head coach"` — the **label**: the words humans see in the box.

Rename the label — `"Head coach"` → `"Bench boss"` — and **nothing breaks**, because nothing ever pointed at the label. Every arrow, view selection, matrix row and chart record follows the id. This is why DDN files are safe to edit aggressively: fixing wording is always free.

The flip side: renaming an **id** breaks every `@ref` that used it (`DDN031` — the reference can't resolve anymore). Ids are structure; labels are paint.

## uid — identity that survives restructuring

Sometimes you *must* change the id — moving an element to another module, reorganizing blocks, regenerating a file from another tool. That's what `uid` is for:

```
object coach "Bench boss" { kind: person; uid: "role-head-coach"; }
```

A `uid` pins a stable identity across refactoring: even when the declaration id or its dotted path changes, the uid says "this is still the same element". It's the feature that lets long-lived workspaces, external tools, and diffs track an element through reorganization. If you hand-write files and never restructure, you may never need it; if a tool generates your DDN, it's the thing that keeps history attached.

A few related rules, in passing:

- **Uniqueness is enforced.** Two declarations sharing a symbol key fail (`DDN024`); module ids must be unique across the workspace (`DDN023`).
- **Nested fields have their own identity**, independent of their label: `@model.customer.contacts.value` is a legal, stable endpoint — you can draw a relation to a field three levels deep and rename every label on the path.

## Try it

```
ddn "0.5";
module "wiki.identity.demo";

data team {
    object coach "Coach" { kind: person; uid: "role-head-coach"; }
    object captain "Captain" { kind: person; uid: "role-captain"; }
    relation leads "leads" @coach -> @captain { kind: assoc; }
}

view hockey "Renames are safe" {
    data: [@team];
    projection { kind: graph; profile: "ddn@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

Paste it into the [tool's source drawer](Guide-Using-the-tool), then:

1. **Rename a label.** `"Coach"` → `"Bench boss"`, Apply. The box shows new words; the arrow never noticed.
2. **Rename an id.** `coach` → `bench_boss` everywhere *except* the `@coach` reference, Apply. `DDN031` tells you the reference dangled — fix the `@ref` (or undo) and reflect on how nice it is to be told.
3. **Use the inspector.** Click the box and rename it there — the tool edits the label and leaves identity alone, which is exactly why inspector renames are always safe.

## Why you care, concretely

- **Reviews get honest.** "Rename Customer to Client everywhere" is a label sweep with zero risk to the diagram's wiring.
- **Merges get boring** (the good kind): two people renaming labels can't conflict structurally.
- **Refactors become possible.** With `uid`, generated and hand-maintained files can be reorganized without losing which thing is which.

## Where next

- [Compact syntax](Guide-Compact-syntax) · [Reuse](Guide-Reuse) · [Troubleshooting](Troubleshooting) (what `DDN031` looks like in the wild)

---

Applies to DDN 0.7.x.

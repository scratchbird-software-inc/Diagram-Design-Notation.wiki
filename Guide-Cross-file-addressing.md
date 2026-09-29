# Cross-file addressing and architecture containers

Big architectures don't fit in one file. DDN's imports already let one file reference another's elements through aliases; **architecture containers** go further: they declare that several files together describe *one* architecture, and they make cross-file references stable, checked, and drawable. The worked example is multi-file UAF traceability: strategic capabilities in one file mapped to operational activities in another.

## The container

```ddn
architecture retail "Retail architecture" {
    files: ["108-uaf-operations.ddn", "108-uaf-governance.ddn"];
    description: "Strategic capabilities here; operations and governance in the base files.";
}
```

The declaring file is the host; the named files are **bases**. Bases join the same module-and-identity machinery imports use — no parallel mechanism — with one hard rule: **no identity collisions across bases**. A duplicate module, declaration, or uid across the files is a clear error, so every module-qualified name means exactly one thing.

## Referencing across files

Once a base is declared, its elements are addressable by **module-qualified identity**: `@retail.ops.ops.deliver` — the module id, then the element path. Bare ids never leave their own file, so nothing becomes ambiguous. A relation whose endpoint lives in a base must be *covered*: the base has to be named in a container (that's the traceability rule — cross-file mappings without a declared container are rejected).

An endpoint outside the current view doesn't fail or vanish: it renders as an **off-page badge** naming the module-qualified identity, joined by a dashed muted edge — you can see exactly where the mapping leads.

## Lightweight associations: x_link

For a loose "this relates to something over there" note, put metadata on any relation:

```ddn
relation x1 "" @fulfill -> @brand { kind: "uaf.mapsto";
    x_link: { file: "108-uaf-governance.ddn", target: "retail.gov.gov.policy1" }; }
```

When the file is present, the target is checked like any other reference. When it's absent — say you opened just one file in the [viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) — you get a small *unresolved* note and a warning, never an error. DDN-only tools may ignore `x_link` entirely; the diagram still reads.

## How it maps to ISO 42010

The container *is* the architecture description (see [Architecture descriptions](Guide-Architecture-descriptions)): it groups the files that together describe one architecture, each view inside stays governed by its profile, and the traceability relations are the correspondences between model kinds — validated, not just drawn.

## More like this

- [Reuse](Guide-Reuse) · [UAF diagrams](Diagrams-UAF) · [Architecture descriptions (42010)](Guide-Architecture-descriptions)

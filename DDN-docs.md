Developer guide

# Build with the DDN utilities.

The model, language and rule modules are independent of the browser. DOM adapters provide viewing and editing; the host supplies IO and authority.

### [Embed a viewer](DDN-docs-embedding)

Create a complete runtime, open source files and mount the read-only browser adapter.

### [Put a diagram on your page](DDN-guide-embed)

The shortest way: about nine lines, then check a file in Node, then convert a file.

### [Load only the required tools](DDN-docs-modular)

Offline packs, shared modules and automatic diagram-family loading.

### [Module responsibilities](DDN-docs-architecture)

How parser, model, profiles, defaults, runtime, presentation and utility adapters fit together.

### [Author the source](DDN-guide-language)

Use the adopted dialect and property codex rather than the deprecated prototype language.

### [Local distributions](DDN-download)

Open complete HTML utilities directly from disk or embed the shared module tree.

## Choose the API for the responsibility

The viewer observes and captures. The designer applies authorized commands through the shared runtime. The verifier checks the selected scope and reports completeness and unsupported capabilities explicitly. Source parsing does not execute arbitrary scripts or fetch missing dependencies.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/docs/index.html). Current contract: `ddn-next-1`, utility API 1.0.

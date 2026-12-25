![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Programmatic verification — scopes and diagnostic results

The independent verifier and shared runtime allow a host to inspect source, references and profile rules without granting editing through a viewer.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fcli-workflow.ddn&view=main&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fcli-workflow.ddn&view=main&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fcli-workflow.ddn&view=main&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/cli-workflow.ddn)

## Why use it?

Scripts and CI need answers, not pictures: which verb may connect these kinds, which diagnostics fired and where, and whether the page survives print rules — all without opening a tool.

## When it helps

Authoring assistance (verbs), CI gates (--diagnostics json, --strict-print), documentation pipelines (publish) and quick previews (--content-size).

## How to read it

- Choose the verification scope and supply the complete source set.

- Inspect diagnostics, completeness and unsupported capabilities explicitly.

- Keep loading, verification, editing and exporting as distinct host responsibilities.

## What you need

- The entry file and included source files

- The installed profile pack

- The requested scope and completion level

## Things to check

- The deprecated prototype CLI commands are not the new utility API.

- A successful source parse alone does not establish semantic completeness.

**Scope of this diagram**

Use the current module APIs. Automated deployment, arbitrary code execution and external process enforcement are outside this example.

## Work with the converted example

- Open the viewer and select `main`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/cli-power-tools.html). Current contract: `ddn-next-1`, utility API 1.0.

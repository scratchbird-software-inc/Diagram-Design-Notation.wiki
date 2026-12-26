Download

# Choose how to run DDN.

The free proof-of-concept viewer, designer and verifier. Choose modular tools or complete single-file utilities, with all 220 adopted profiles supported.

The proof-of-concept tools below are under GPL-2.0-or-later. The notation they draw is under the PostgreSQL License. You do not need these tools to use DDN.

## Modular tools

Open [Viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/modular/viewer.html) , [Designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/modular/designer.html)  or [Verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/modular/verifier.html) . For offline use, [download the complete folder as a ZIP](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-modular.zip) , extract it and open the appropriate HTML file. Keep its chunks and resource files together.

[Modular embedding and deployment](DDN-docs-modular)

## Complete single-file utilities

### [DDN viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-viewer.html)

Read-only viewing, navigation, source inspection and supported snapshot capture.

### [DDN visual designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-visual-designer.html)

The viewer plus authorized visual and source editing, history and lifecycle actions.

### [DDN verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-verifier.html)

Independent source, property, reference and semantic diagnostics.

### [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)

Turn a file from another tool (Mermaid, Graphviz, PlantUML, Structurizr, BPMN, GraphML or draw.io) into DDN text, with a report of what was approximated. Separate from the viewer and designer.

[All the formats the converter reads](DDN-guide-bring-your-diagrams) .

## Command-line converter

The same converters run in Node 18 or newer with no dependencies: [ddn-convert.mjs](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-convert.mjs) . Try `node ddn-convert.mjs mermaid diagram.mmd > diagram.ddn` (you can leave out the format when the file name ends in `.mmd`, `.gv`, `.puml`, `.dsl`, `.bpmn`, `.graphml` or `.drawio`; the formats are `mermaid`, `dot`, `plantuml`, `structurizr`, `bpmn`, `graphml` and `drawio`); the report goes to standard error, and `--list` shows what each format reads. `--help` shows all the options and `--version` the version. The exit code is 0 when it converted, 1 when nothing converted, 2 for wrong use and 3 when a file could not be read or written. [A guide for each format](DDN-guide-bring-your-diagrams)  · [Put a diagram on your page](DDN-guide-embed) .

## JavaScript modules

For embedding, use these facades together with the shared `modules/` directory. Downloading only a facade does not include its dependencies.

- [ddn-viewer.js](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-viewer.js)

- [ddn-visual-designer.js](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-visual-designer.js)

- [ddn-verifier.js](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-verifier.js)

The converters are an optional pack: keep [ddn-convert.js](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-convert.js)  and its `convert/pack.js` beside a designer page and its *Import from Mermaid…* command works. Without them the designer simply says the pack was not found.

[Embedding instructions](DDN-docs-embedding)  · [Converted example sources](DDN-gallery)

## Saving your work

The designer returns edited source for download. The browser’s download action controls where it is stored. Opening the viewer or verifier does not alter your original file.

The DDN proof-of-concept tools are free for general public use under [GPLv2 or later](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/license/index.html#tools) , and the notation is under the PostgreSQL License. No Weaver subscription is required. Keep the [licence text](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/LICENSE) , [notices](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/NOTICE.md)  and third-party resource licences with redistributed copies. Visit the [public DDN project](https://github.com/scratchbird-software-inc/Diagram-Design-Notation)  for source and contributions.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/index.html). Current contract: `ddn-next-1`, utility API 1.0.

![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Techniques

# Publication — page furniture and composed output

A document view organizes model content for a target output, with page size, captions, headers, footers and other declared presentation settings.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fpublication-chrome.ddn&view=overview&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fpublication-chrome.ddn&view=overview&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fpublication-chrome.ddn&view=overview&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/publication-chrome.ddn)

## Why use it?

Titles, dates, page numbers and figure numbers belong in the source, not in a post-processing step — one declaration keeps every exported page consistent and reviewable.

## When it helps

Print packs, release documentation, filings — anything that leaves the screen as a set of numbered pages.

## How to read it

- Distinguish the content bounds from the document page and its margins.

- Inspect captions, references and page furniture at the final output size.

- Check the exporter capabilities installed in the utility before selecting an output format.

## What you need

- Views and other document content

- The intended output format

- Page and presentation settings

## Things to check

- An output-format declaration does not install an exporter.

- A snapshot does not automatically remain live after export.

**Scope of this diagram**

The document contract and installed export capabilities are separate; unsupported formats must be reported explicitly.

## Work with the converted example

- Open the viewer and select `overview`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Rotated detail variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fpublication-chrome.ddn&view=detail&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/publication-chrome.html). Current contract: `ddn-next-1`, utility API 1.0.

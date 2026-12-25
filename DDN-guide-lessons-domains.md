![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Data structures and meaning

# Semantic domains and candidate bindings

Semantic domains: named value sets with their rules, and which fields bind to which domain.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F08-domains.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F08-domains.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fuse-cases%2F08-domains.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/use-cases/08-domains.ddn)

## Why use it?

Shared meaning beats shared spelling — a domain contract stops "status" meaning six different things.

## When it helps

Whenever the same concept appears in several tables, payloads or teams.

## How to read it

- Domains are named rule sets; fields borrow them.

- A field bound to two conflicting domains is a defect, not a convenience.

## What you need

- The value sets and their rules

- The fields that use them

- Who owns each domain

## Things to check

- Do not clone a domain instead of referencing it.

- Do not bind by name when a reference exists.

**Scope of this diagram**

Declared bindings only; the registry validates references, not your data at rest.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/domains.html). Current contract: `ddn-next-1`, utility API 1.0.

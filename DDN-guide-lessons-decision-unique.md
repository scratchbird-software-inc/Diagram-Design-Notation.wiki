![Decision table: Lists the conditions and the answer to give for each combination.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/decision-rules-1.svg)

[Field guide](DDN-guide)  / Matrices, tables and analysis panels

# Typed decision table — unique match

A typed decision table where exactly one rule may match any input: overlapping conditions are defects, not style.

[decision.rules@1](DDN-reference-profiles-decision-rules-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=decision_unique&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=decision_unique&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fquality%2Fviews.ddn&view=decision_unique&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/quality/views.ddn)

## Why use it?

Uniqueness is the strongest review contract a rule set can carry — any ambiguity fails loudly.

## When it helps

Rules that must be exhaustive and mutually exclusive (fee codes, eligibility).

## How to read it

- Every input hits exactly one row — or the table is broken.

- Type domains on inputs define what "match" may claim.

## What you need

- The input fields and domains

- Non-overlapping rule rows

- The output column

## Things to check

- Do not write two rows that can both be true.

- Do not leave a domain hole: unique also requires complete.

**Scope of this diagram**

Bounded evaluation against one input record; no arbitrary rule-language execution.

## Work with the converted example

- Open the viewer and select `decision_unique`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/decision-unique.html). Current contract: `ddn-next-1`, utility API 1.0.

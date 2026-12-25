![Services: Shows who offers and who uses each service.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/soaml-services-1.svg)

[Field guide](DDN-guide)  / Standards families

# SoaML service architecture

Participants offering and consuming services through service contracts — the architecture of who serves whom.

[soaml.services@1](DDN-reference-profiles-soaml-services-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F88-soaml.ddn&view=arch&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F88-soaml.ddn&view=arch&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F88-soaml.ddn&view=arch&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/88-soaml.ddn)

## Why use it?

Service landscapes rot by assumption; SoaML makes the contracts and their consumers a drawable, checkable graph.

## When it helps

Service inventory design, API landscape reviews, consumer-provider onboarding.

## How to read it

- Participants are the parties; service interfaces (ball/socket style) attach contracts to ports.

- The choreography variant shows the message order the contract permits.

## What you need

- The participants

- The service contracts

- Who provides and who consumes each

## Things to check

- Do not draw a consumer wired to a provider without the contract between them.

- A contract with no choreography is underspecified — the variant shows why.

**Scope of this diagram**

Declared architecture with contract-attachment validation; runtime governance is out of scope.

## Work with the converted example

- Open the viewer and select `arch`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

## Other views in this example

- [Service choreography variant](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F88-soaml.ddn&view=choreography&mode=view)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/soaml-services.html). Current contract: `ddn-next-1`, utility API 1.0.

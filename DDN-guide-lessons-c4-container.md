![Inside the system: Shows the main applications and data stores a system is built from.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/c4-container-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Application/container responsibilities — C4-style

Inside the system: the deployable containers (apps, services, stores) and their responsibilities.

[c4.container@1](DDN-reference-profiles-c4-container-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F25-c4-views.ddn&view=container&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F25-c4-views.ddn&view=container&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F25-c4-views.ddn&view=container&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/25-c4-views.ddn)

## Why use it?

This is the map a new developer uses for the first week.

## When it helps

Onboarding, ownership reviews, deployment planning.

## How to read it

- Each container owns a responsibility you can state in one line.

- Connections name the protocol and direction, not just "talks to".

## What you need

- The containers

- One-line responsibilities

- The protocols between them

## Things to check

- Do not list libraries as containers — they are not independently deployable.

- Do not let a container have no stated responsibility.

**Scope of this diagram**

C4-style equivalent; deployment detail belongs to the deployment view.

## Work with the converted example

- Open the viewer and select `container`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/c4-container.html). Current contract: `ddn-next-1`, utility API 1.0.

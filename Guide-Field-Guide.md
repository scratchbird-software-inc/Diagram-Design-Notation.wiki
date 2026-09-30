# The field guide — lessons you can poke

Reading about diagrams is one thing. **Changing one and watching what happens** is where the lesson sticks. The **DDN Diagram Field Guide** is the second half of the teaching: a big shelf of chapters where every diagram on the page is *alive* — you can edit the real source right there, see the picture change, and undo it again.

**[Open the field guide](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/)**

## What it is

**146 chapters**, one per question you might actually ask: "How do I read a RACI matrix?", "When do I want a box plot instead of a histogram?", "What does a BPMN choreography show that a process diagram doesn't?" Each chapter is short and always the same shape:

- **What / why / when** — plain words about the diagram type, no jargon wall.
- **A live example** — rendered on the page from its real `.ddn` source, right in front of you.
- **A guided first edit** — one button makes a real change (rename an element, change a value, fill a matrix cell), and the page proves the render changed. Another button undoes it. The *evidence ships in the page*: before/after hashes, recorded when the chapter was built.
- **The source, openable** — flip open the source drawer, change anything, apply it. Invalid text gets rejected with a named diagnostic; good text re-renders.
- **Limits and mistakes** — what the diagram honestly can't tell you, and the traps people fall into.

Many chapters have **variants** — the same model drawn as a sunburst *and* a tidy tree *and* circle packing, so you can feel what changes and what doesn't. Decision-table and lifecycle chapters add a small **evaluation panel**: give the table a JSON input and watch the verdict, or replay an event list through the state machine.

## How it differs from this wiki

| | The wiki | The field guide |
| --- | --- | --- |
| Teaching style | **Readable** — prose, pictures, links | **Executable** — live diagrams you edit |
| You do | Read, understand, then go try it | Try it while you understand it |
| Best at | The *why* of each diagram type | The *feel* of the notation doing its job |
| Runs where | Anywhere text renders | In the browser (or offline — see below) |

They're companions, not duplicates. A common path: read the wiki page about a diagram type to know whether you need it, then open its field-guide chapter and actually drive one.

## Using it well

1. **Start from the learning paths** on the guide's front page — small curated sequences (model-first, processes, data-to-decisions) instead of 146 doors at once.
2. **Always push the button.** The guided edit is the point of the guide. Do it, watch, undo.
3. **Break things on purpose.** The source drawer is a sandbox with an undo stack. Type nonsense, read the diagnostic — that's half the education.
4. **Take it offline.** The whole edition — every chapter, every live example, the full runtime — also ships as **one self-contained file**: [portable.html](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/portable.html). Save it (about 3 MB), and the entire guide works with no network at all. Chapters deep-link by hash (`#/raci`, `#/histogram`), so you can bookmark straight into it.

## Honest scope

The guide's **133 native** chapters cover things DDN directly implements, and **13 technique** chapters teach authoring craft (looks, routing, crossings, spacing, palettes, publication). Together they exercise **all 12 projection kinds** — graphs, charts, matrices, tables, decision tables, timelines, maps, state machines, and the rest. It is a tutorial, not a conformance suite: a chapter that renders green teaches reading and editing; it doesn't certify your model.

For the opposite direction — prose-first teaching about each diagram family — that's this wiki, starting at [all the diagram types](Ref-Diagram-types). For the raw vocabulary, the [syntax summary](Ref-Syntax-summary).

# Whiteboard walls (sticky notes and string)

## 1. What it is

A whiteboard wall is the collaborative-workshop idiom drawn honestly: free-form **sticky notes** in six paper colours, held up with **push-pins** or **tape**, connected by **string** — a relation line that sags like thread pinned between two notes. No name headers, no field rows, no kind chips: the note *is* its text.

![A whiteboard wall: coloured sticky notes with pins and tape, connected by sagging string](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/corpus/basics-109-whiteboard-workshop.svg)

## 2. What it's for

Discovery workshops, brainstorming, affinity grouping, retrospectives — the phase where the model isn't agreed yet and record-keeping tooling would slow the conversation to a crawl. One thought per note, colour as the loosest possible grouping, string for "these two belong together". When the wall settles, the surviving clusters graduate into real entities and relations; the wall itself stays as the workshop record.

## 3. Why this one and not another one

- **Whiteboard vs [mind map](Diagrams-Trees):** a mind map has a centre and a hierarchy; a wall has neither. If your thoughts already have a trunk, use the map.
- **Whiteboard vs [fishbone](Diagrams-Fishbone):** the fishbone organizes a brainstorm about *one stated effect* into categories. A wall is earlier and looser — no head, no bones.
- **Sticky note vs `note`:** the plain [note kind](Ref-Kinds-Concept) is an annotation *attached to a model*; a sticky note is the model — the whole wall is notes and string.

## 4. Example use cases

- **Sprint retrospective:** one note per observation, colour per sentiment, string between cause and effect.
- **Requirements discovery:** customer statements on pink notes, candidate features on blue, risks on orange — string marks what threatens what.
- **Event storming warm-up:** domain events on orange notes before they get ordered into a timeline.

## 5. Meet the symbols

**The sticky note.** Kind `note.sticky` (author it with the `sticky` alias). The body is the plain `description` — wrapped as free-form text, nothing else renders. Decorations come from the `x_sticky` contract:

- `colour` — one of `yellow` (the default), `pink`, `blue`, `green`, `orange`, `purple`.
- `pin: true` — a red push-pin through the top edge.
- `tape: true` — two translucent tape strips over the top edge.

Pin and tape are independent: a note can be pinned, taped, both, or neither.

**The string.** A relation in a view whose layout declares `routing: string` (or a per-relation `route @… { routing: string; }` hint). Geometry is the straight corridor between the two notes; the drawn line is a gently sagging cubic with a deterministic wobble, so the same wall always renders the same strings. String is presentation only — it carries the relation, it never adds meaning to it, and crossings with other strings are just crossings.

## 6. Make it yourself

A tiny workshop wall. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.whiteboard.retro";

data wall {
    sticky good "Went well" { description: "Deploys were boring. Keep them that way."; x_sticky: { colour: green, pin: true }; }
    sticky bad "Went badly" { description: "Two incidents from the same missing index."; x_sticky: { colour: orange, tape: true }; }
    sticky action "Try next" { description: "Load-test the migration before the next cutover."; x_sticky: { colour: blue, pin: true }; }
    relation s1 @bad -> @action { kind: assoc; }
}

view retro "Retro wall" {
    data: [@wall];
    projection { kind: graph; profile: "ddn@1"; }
    layout { algorithm: grid; gap: 120px; routing: string; }
    display { kind: none; }
    publication { size: content; fit: none; }
}
```

Things to try: recolour a note (`colour: purple`), swap its pin for tape, add a fourth note and a second string. The strings re-sag; nothing else moves.

## 7. Where it breaks down

- **Sticky notes don't take fields.** A note with rows is an entity — model it as one. The wall deliberately has no structure to hide a schema in.
- **String is not a route guarantee.** On dense walls strings cross; there is no crossing treatment for string routing, because a workshop wall doesn't certify geometry. Move to orthogonal or curved routing when the diagram graduates.
- **Six colours, two decorations.** The palette is fixed by the `x_sticky` contract; custom paper colours are a publication-format concern, not a modelling one.

## 8. See also

- [Field Guide](Guide-Field-Guide) — the *Whiteboard wall* technique chapter, with an edit exercise.
- [Layout and appearance](Guide-Layout-and-appearance) — routing options in general.
- [Element reference](Ref-Element-reference) — `note.sticky` in the kind catalogue.

# The three parts: data, format, view

**October 14 update:** the 0.8.0 alpha tools now manage DDN models/views,
DDNA companions and DDNN text documents together. See [Unified workspace](Guide-Unified-workspace)
for current section editing, save/reopen and session-state limits.


Every DDN file is built from three ideas. Learn these and the rest of the wiki is easy.

## The idea in one sentence

**Data** says *what exists*, **format** says *how it should look*, and a **view** says *draw this data, this way, as this kind of picture*.

Why split them? Because they change for different reasons. Your data changes when the world changes (a new table, a new step). Your format changes when your taste changes (dark mode, a bigger page). Your views change when your audience changes (a flowchart for the team, an ER diagram for the database crew). Keeping them apart means you fix each one in exactly one place — and one set of facts can honestly feed many pictures.

## A tiny complete example

Here's a whole DDN file with all three parts labelled. It's complete — you can paste it into the [tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html) source drawer and Apply it as-is:

```
ddn "0.5";
module "wiki.three.parts";

// PART 1 — DATA: what exists and how it connects.
data team {
    object coach "Coach" { kind: person; }
    object captain "Captain" { kind: person; }
    relation leads "leads" @coach -> @captain { kind: assoc; }
}

// PART 2 — FORMAT: how the drawing should look and behave.
format look {
    notation core;
    style classic;
    layout roomy { algorithm: grid; gap: 90px; }
    bundle standard {
        notation: @core;
        style: @classic;
        layout: @roomy;
    }
}

// PART 3 — VIEW: draw this data, with this format, as this kind of picture.
view hockey "One coach, one team" {
    data: [@team];
    format: @look.standard;
    projection { kind: graph; profile: "ddn@1"; }
}
```

Two boxes, one arrow, about 20 lines. Now the parts, one at a time.

## Part 1 — Data: the facts

A `data` block lists **objects** (the things) and **relations** (the connections between things).

- `object coach "Coach" { kind: person; }` — there's a thing, internally called `coach`, shown to readers as "Coach", drawn with the person shape.
- `relation leads "leads" @coach -> @captain { kind: assoc; }` — coach points at captain, and the line is labelled "leads". Read it as a sentence: *Coach leads Captain*.

Notice what the data does **not** say: no colours, no positions, no sizes. The data is the truth; everything visual lives elsewhere. That's deliberate — if the colour lived in the data, you couldn't draw the same facts two different ways without copying them.

## Part 2 — Format: the look

A `format` block holds named style choices:

- `style classic;` — the classic drawing look.
- `layout roomy { algorithm: grid; gap: 90px; }` — place things on a grid with 90 pixels of breathing room.
- `bundle standard { … }` — a **bundle** wraps several choices into one named package, so a view can grab the whole "look" in one reference.

Formats are reusable. Write one `format` block you like and every view in every file can share it — your diagrams start looking like they belong to the same family, because they do.

## Part 3 — View: the picture

A `view` is where it comes together:

- `data: [@team];` — draw the facts from the `team` block. (A view can pull from several data blocks.)
- `format: @look.standard;` — dress it in the `standard` bundle. (Leave this out and you get sensible defaults.)
- `projection { kind: graph; profile: "ddn@1"; }` — the **projection** picks the picture family. `kind: graph` means "boxes and lines"; the [profile](Glossary#profile) picks the exact recipe. Swap in `"flow.basic@1"` and the same data becomes a flowchart; `kind: chart` turns records into bars and lines.

The view's name and title — `hockey "One coach, one team"` — are what you pick in the tool's view dropdown.

## Why you'd actually care

Say the coach changes. You edit **one line of data** — and every view of that data (the org chart, the flowchart, the RACI matrix) is correct the next time it renders. No hunting through five drawings fixing the same name. That's the whole point of the split: the facts live once, the pictures follow.

It works the other way too. Want a dark version for slides? Add a `style dark { theme: dark; }` to the format, point a second view at it, and you have two pictures of the same truth — one for the wiki, one for the projector.

## Common mix-ups

- **Putting look-stuff in the data.** If you catch yourself wanting colours inside a `data` block, you want the appearance drawer or a format instead.
- **Thinking the view is the diagram.** The view is a *recipe* for a diagram. The same data with a different profile is a different diagram — and that's a feature.
- **One view per file.** A file can hold many views. The tool's dropdown lets you flip between them.

## Where next

- [Using the tool](Guide-Using-the-tool) — the full interface, with screenshots.
- [ER diagrams](Diagrams-ERD), [Flowcharts](Diagrams-Flowcharts), [Charts](Diagrams-Charts) — see the three parts in real diagram types.

---

Updated for DDN 0.8.0 alpha; historical examples may declare earlier source dialects.

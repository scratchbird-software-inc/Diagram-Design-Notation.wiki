# Your first diagram (in five minutes)

No install. No account. You'll open the tool, paste twelve lines of text, and watch a diagram draw itself.

## Why start here

Because the fastest way to "get" DDN is to see text turn into a picture once. After that, everything else in this wiki is just detail.

## Step 1 — open the tool

Click here: **[open ScratchWeaver](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html)**. It runs in your browser. Nothing is uploaded anywhere — the whole tool is one page that works on your machine.

## Step 2 — open the source drawer

The **source drawer** is the panel where the DDN text lives. Click the `<>` icon in the toolbar (top of the page). A text panel slides up from the bottom.

Don't have the tool handy? The [files drawer](Guide-Using-the-tool) also has a paste box — but the `<>` drawer is the direct route.

## Step 3 — paste this

Select whatever text is in the editor, delete it, and paste this instead:

```
ddn "0.5";
module "wiki.first";

// The smallest useful DDN file: a three-step flowchart.
data steps {
    object start "Kettle on" { kind: "flow.start"; }
    object steep "Steep the tea" { kind: "flow.process"; }
    object enjoy "Enjoy" { kind: "flow.end"; }
    relation r1 "boils" @start -> @steep { kind: "flow.next"; }
    relation r2 "ready" @steep -> @enjoy { kind: "flow.next"; }
}

view making_tea "Making tea" {
    data: [@steps];
    projection { kind: graph; profile: "flow.basic@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

Click **Apply**. That's it — a flowchart with three boxes and two arrows. You just wrote a diagram.

[Prefer to see it before you paste? Try a bigger example live.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/05-flow.ddn&mode=explore)

## What did you just write?

Read it once more, slowly. It's almost English:

- Three **objects**: a start, a process, an end. The quoted text is the label you see in the box.
- Two **relations**: arrows from one object to the next. `@start -> @steep` reads as "start points at steep".
- One **view**: "draw the `steps` data as a flowchart" (`flow.basic@1` is the flowchart recipe, called a [profile](Glossary#profile)).

The `kind:` bits pick the shapes. `flow.start` is a rounded pill, `flow.process` is a rectangle, `flow.end` is a pill again — because that's what flowchart readers expect. You didn't place anything. DDN laid it out for you.

## Step 4 — play

Back in the tool, try these one at a time (Apply after each):

1. **Rename something.** Change `"Steep the tea"` to `"Steep the tea 4 minutes"`. The box grows to fit. You didn't move anything — the layout healed itself.
2. **Add a step.** Add a line `object warm "Warm the pot" { kind: "flow.process"; }` after `start`, and change `r1` to point `@warm -> @steep`, plus a new relation `@start -> @warm`. Now it's a four-step chart.
3. **Break it on purpose.** Delete a semicolon and Apply. You get a red message with a code and a location. That's DDN telling you exactly where it stopped understanding you. Put the semicolon back.

That third one matters more than it looks: DDN would rather complain clearly than draw something wrong. When a diagram looks off later, the message bar is your friend.

## Where next

- [The three parts](Guide-The-three-parts) — the one idea behind all of DDN: data, format, view.
- [Using the tool](Guide-Using-the-tool) — every button and drawer, with pictures.
- [Flowcharts](Diagrams-Flowcharts) — what this diagram type is actually *for*.

---

Applies to DDN 0.7.x.

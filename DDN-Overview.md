# Diagrams from plain text.

Describe what is in your diagram in a few lines. DDN draws it, checks it and keeps it readable. It is free and open source.

[Open the designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design) [Browse the diagrams](DDN-gallery)

```
view "board" as "kanban.board@1"1    element "To do" as container2        element "Update the returns policy page"        …    element "In progress" as container        with            metadata                x_kanban3                    wip 3                    …        element "Refund backlog"            with                metadata                    x_kanban                    …4                        blocked true
```

Try it: change a line, such as wip 3 to wip 2. Nothing is saved.

Line {line} of the file Loading the viewer… Drawing your change… The picture shows your change. The original picture is back. The numbered marks on the picture are hidden while you edit. The verifier found a problem on line {line}: The verifier found a problem on line {line}, which is not shown here: The picture still shows your last good version. The viewer could not be loaded, so the picture cannot change. The viewer could not draw this file:

![A Kanban board in the night look, with four columns: To do, In progress, In review and Done. The In progress column shows 4 of 3 in red, and one card has a red bar and the word blocked.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/kanban-board-1--night.svg)**1****2****3****4**

```

```

kanban.board@1 / support team board

## 220 kinds of diagram

Boards, org charts, data models, charts, process maps and more.

## Runs in your browser

Nothing to install. Your file stays on your computer.

## An open format

The format is documented, so other programs can read and draw it too.

## What do you want to draw?

[Business and strategy](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-biz) [Projects and processes](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-proc) [Software and IT](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-soft) [Databases and records](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-data) [Charts and numbers](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-num) [Engineering and systems](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-eng) [For everyone](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#audience-every)

## One model, many pictures

This one file states the facts once: who does what in a purchasing process. It then draws them in 27 different views. Three of them are shown here. This one file states the facts once: who does what in a purchasing process. It then draws them in 27 different views. Choose a view to see it.

```
        title "Issue purchase order"        …view "raci" as "matrix.raci@1"…view "dfd_gane" as "dfd.gane_sarson@1"…view "structure" as "uml.structure@1"
```

[![Who is responsible: A grid showing who does, approves, advises and is told about each task.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/matrix-raci-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-matrix-raci-1)

### Who is responsible

[![Data flow (rounded boxes): Shows where information comes from, where it is kept and where it goes.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/dfd-gane-sarson-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-dfd-gane-sarson-1)

### Data flow (rounded boxes)

[![Class diagram: Shows the parts of a program and how they relate.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/uml-structure-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-uml-structure-1)

### Class diagram

Move between views with the arrow keys. Press Enter to show one.

![03 / Model-derived RACI, matrix.raci@1](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/views/examples-projections-views.ddn--raci.svg)![](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/.)

```
view "raci" as "matrix.raci@1"
```

View {number} of {count}: {title} That picture could not be loaded.

## Pictures for many kinds of work

Each picture below is drawn from a plain text file. They include a business canvas, an organisation chart, software, data, a chart, a plan and an engineering model.

[![Business model canvas: One page that sums up how a business makes money.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/canvas-bmc-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-canvas-bmc-1)

### Business model canvas

[![Organisation chart: Shows who reports to whom.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/org-tree-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-org-tree-1)

### Organisation chart

[![System in its surroundings: Shows a system and the people and systems around it.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/c4-context-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-c4-context-1)

### System in its surroundings

[![Cause and effect: Lists the possible causes of a problem on branches, like a fish skeleton.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/fishbone-basic-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-fishbone-basic-1)

### Cause and effect

[![Entity-relationship (Chen): Shows things you keep records about and how they connect.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chen-basic-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chen-basic-1)

### Entity-relationship (Chen)

[![Bar, line and pie charts: The common charts for comparing numbers across groups or over time.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/chart-basic-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-chart-basic-1)

### Bar, line and pie charts

[![Timeline: Puts events in the order they happened or will happen.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/timeline-basic-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-timeline-basic-1)

### Timeline

[![System blocks, newer rules: The same, checked against newer rules.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/sysml-bdd-2.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-sysml-bdd-2)

### System blocks, newer rules

[See every diagram type](DDN-gallery)

## Three proof-of-concept tools

These tools show the notation working. They are not the only way to use it: anyone may make their own.

### Visual designer

Change the picture or the text. Each change shows on the other side.

[![Kanban board: Shows work as cards in columns, with limits on how much is in progress.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/kanban-board-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-kanban-board-1)

### Kanban board

[Open the designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design)

### Viewer

Open a file and look around. Read the source behind any part of the picture.

[![Organisation chart: Shows who reports to whom.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/org-tree-1.svg)](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-org-tree-1)

### Organisation chart

[Open the viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=view)

### Verifier

Check a file against the rules. A message points to the line that needs a fix.

```
15            metadata16                x_kanban17                    wip "three"
```

```
home-broken.ddn: NOT valid at syntax
  error property.value: Expected a finite integer
```

The verifier points to line 15 and says what it expected there.

[Open the verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=verify)

[Download the utilities](DDN-download)

## What is open

### The notation and its requirements

Everything in the standard folder is under the PostgreSQL License: the language, the rules for each diagram type and the test cases. Use it, copy it, change it and share it, with no fee and no agreement. Keep the copyright notice and licence text with it.

### The proof-of-concept tools

The viewer, visual designer and verifier, with DDN’s own documentation, examples and website code, are free software under GPL-2.0-or-later. They show the notation working.

### Make your own tools

The notation puts no limit on your tools, and they can use any licence. Code you copy from the DDN tools stays under the GPL.

[Read the full licence page](DDN-license)

## Live render, generated in your browser

This embedded view runs the new viewer. Open the tools to select another view, inspect the source, edit a copy or check diagnostics.

[Open the full viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=view)

## From the first sketch to the reference contract

### [The complete gallery](DDN-gallery)

Diagram types grouped by who they are for, each with a real example you can open.

Preview, source, edit and verify

### [Paper, shadows and stationery](DDN-features-paper)

Compare paper silhouettes, coloured notes and pads, push-pins, paper clips, binder clips and tape.

Configurable vector appearances

### [Appearance standards and presets](DDN-features-appearance)

Movable forms for textures, local fonts and colour; reusable user and company presets.

Light, dark, midnight and warm

### [Field guide](DDN-guide)

Understand what each diagram communicates, when to use it and how to review its actual source.

160 diagram and process lessons

### [Element and relation reference](DDN-reference)

Look up permitted roles, connection endpoints, properties and profile-specific defaults.

Generated from the adopted codex

### [Visual designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design)

Build on the viewer with editing, data and field controls, profile selection and source changes.

One person, in the browser

### [Embed the utilities](DDN-docs)

Use the shared runtime with a read-only viewer, a designer or an independent verifier.

Modular JavaScript APIs

### [Draw the same everywhere](DDN-standard-rendering)

The rendering specification says, step by step, how each diagram is drawn, so any program can draw the same picture.

1856 test cases to check against

### [Free icons and fonts](DDN-guide-free-fonts-and-icons)

Where to find them, and how to use them in your diagrams.

Downloaded once, kept with your file

### [Language and standard](DDN-standard)

Read the new source rules, lifecycle model, defaults hierarchy and profile boundaries.

ddn-next-1

## The ScratchBird suite of systems software

DDN is the free, open-source diagramming project sponsored by [ScratchBird Software Inc.](https://scratchbird.ca)  The suite also includes Weaver, ScratchBird CDE and ScratchRobin, each with its own product and licensing terms.

![DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/brand/ddn-dark.svg)

### [DDN](https://github.com/scratchbird-software-inc/Diagram-Design-Notation)

The open notation (PostgreSQL License), plus proof-of-concept viewer, designer and verifier tools (GPLv2 or later).

![Weaver](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/brand/scratchweaver-dark.svg)

### [Weaver](https://scratchbird.ca/weaver)

The separate commercial platform for collaboration and connected design.

![ScratchBird CDE](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/brand/scratchbird-dark.svg)

### [ScratchBird CDE](https://scratchbird.ca/bird)

The Convergent Data Engine in the ScratchBird suite.

![ScratchRobin](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/assets/brand/scratchrobin-dark.svg)

### [ScratchRobin](https://scratchbird.ca/robin)

The open-source workbench for many database engines in the ScratchBird suite.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/index.html). Current contract: `ddn-next-1`, utility API 1.0.

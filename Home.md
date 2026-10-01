# DDN — the wiki

This wiki is for everyone — people who have never drawn a diagram in their life, and experts who draw them every day. A diagram only works if the person looking at it understands it. So these pages don't just show you how to make each diagram — they explain what it's for, when to use it, and what its symbols mean, so the diagrams you make actually say something.

Looking for the tools and downloads? That's the **[project website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/)** — and the **[field guide](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/)** there has 146 live, editable chapters if you learn better by doing than reading.

## The 30-second pitch

**DDN (Diagram Design Notation)** is a way of writing diagrams as plain text. You describe *what* things exist and *how* they connect. DDN works out the drawing — the boxes, the lines, the colours, the layout. Change the text, and the picture changes with it. No dragging boxes around by hand unless you want to.

**ddn-viewer** is the free tool that reads DDN and draws it — display and simple verification, nothing more. Its sibling, **ddn-designer**, does simple edits and small diagrams. Both are open source, run in your browser with nothing to install, and your diagram text never leaves the page. Both use the complete notation and rendering core — only the tool depth differs from the commercial products. The ddn family is sponsored by **[ScratchWeaver](https://scratchbird.ca/weaver)** — also the commercial full diagramming suite built on ddn (subscription, some on-site licensing) — and **[ScratchRobin](https://github.com/scratchbird-software-inc/CDEadmin)** is the commercial database console and analytics package that owns back-end engines like KEEL, which will never be part of ddn, ddn-viewer, or ddn-designer. The makers are [ScratchBird Software Inc](https://www.scratchbird.ca) — see the sister [ScratchBird project](https://github.com/scratchbird-software-inc/ScratchBird) ([wiki](https://github.com/scratchbird-software-inc/ScratchBird/wiki)).

Why bother writing a diagram as text? Because text is easy to copy, easy to email, easy to fix, and easy to keep next to the work it describes. And because one text file can give you *many* pictures of the same thing — a flowchart for the team, an ER diagram for the database crew — that never drift out of sync.

## Three things you can do here

1. **View** diagrams. Open the tool, pick an example, zoom around.
2. **Author** diagrams. Write a few lines of DDN — or click things together in design mode — and watch the picture appear.
3. **Embed** diagrams. Drop a live DDN diagram into your own web page or app.

## See one right now

Here's a crow's-foot ER diagram, drawn by DDN from a small text file:

![A crow's-foot ER diagram of customers, purchases, invoices and invoice lines](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/erd-crowfoot-1.svg)

[Open this exact diagram in the live tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/37-crows-foot-erd.ddn&mode=explore) — pan it, zoom it, open the source drawer and change a word. That's the whole idea.

## Choose your path

| I want to… | Start here |
| --- | --- |
| Make my first diagram in five minutes | [Your first diagram](Guide-Your-first-diagram) |
| Learn by doing — 146 live, editable chapters | [The field guide](Guide-Field-Guide) |
| Have a chat AI write the DDN for me | [AI-assisted diagrams](AI-Assisted-Diagrams) |
| Understand how DDN thinks (data / format / view) | [The three parts](Guide-The-three-parts) |
| Learn every button and drawer in the tool | [Using the tool](Guide-Using-the-tool) |
| Draw by clicking, not typing | [Designing visually](Guide-Designing-visually) |
| Put a diagram in my docs, slides, or wiki | [Sharing and exporting](Guide-Sharing-and-exporting) |
| Learn what an ER diagram is really for | [ER diagrams](Diagrams-ERD) |
| See the full UML 2.5.1 coverage (all 14 families) | [UML diagrams](Diagrams-UML) · [exclusions](UML-not-supported) |
| Draw BPMN 2.0.2 (process, collaboration, choreography, conversation) | [BPMN diagrams](Diagrams-BPMN) · [CMMN cases](Diagrams-CMMN) |
| Model a system in SysML 1.6 (all nine diagram families) | [SysML diagrams](Diagrams-SysML) |
| Draw service architectures (SoaML 1.0.1) | [SoaML diagrams](Diagrams-SoaML) |
| Describe an enterprise architecture (UAF 1.2, all 12 domains) | [UAF diagrams](Diagrams-UAF) |
| Chain events and functions (full EPC) | [EPC diagrams](Diagrams-EPC) |
| Model functions with ICOM arrows (IDEF0) | [IDEF0 diagrams](Diagrams-IDEF0) |
| Move tokens through places and transitions (Petri nets) | [Petri nets](Diagrams-Petri-nets) |
| Model facts and roles (ORM 2) | [ORM diagrams](Diagrams-ORM) |
| Map material and information flow (VSM) | [VSM diagrams](Diagrams-VSM) |
| Bind icon sets to kinds (icon libraries) | [Icon libraries](Diagrams-Icons) |
| Describe telecom systems (SDL / Z.100) | [SDL diagrams](Diagrams-SDL) |
| Browse the shipped icon packs | [Network](Symbols-Network) · [VSM](Symbols-VSM) · [P&ID](Symbols-PID) · [Electrical](Symbols-Electrical) · [Tabler](Symbols-Tabler) · [Iconoir](Symbols-Iconoir) · [General](Symbols-General) |
| Author or load my own icon pack | [Icon packs](Guide-Icon-packs) |
| Wire typed function blocks (IEC 61131-3 FBD) | [FBD diagrams](Diagrams-FBD) |
| Draw ladder-logic rungs (IEC 61131-3 LD) | [Ladder diagrams](Diagrams-Ladder) |
| Map business decisions and their rules (DMN 1.4) | [DMN diagrams](Diagrams-DMN) · [Decision tables](Diagrams-Decision-tables) |
| Learn when a flowchart is the right choice | [Flowcharts](Diagrams-Flowcharts) |
| Turn numbers into bar, line, or pie charts | [Charts](Diagrams-Charts) |
| Find the right diagram type for my job | [All 98 profiles](Ref-Diagram-types) |
| Write less DDN for the same diagram | [Compact syntax](Guide-Compact-syntax) · [Reuse](Guide-Reuse) |
| Make it look exactly right | [Layout and appearance](Guide-Layout-and-appearance) |
| Map DDN onto ISO/IEC/IEEE 42010 | [Architecture descriptions](Guide-Architecture-descriptions) |
| Understand DDNA, the automation standard | [DDNA overview](DDNA-Overview) |
| Reference elements across .ddn files | [Cross-file addressing](Guide-Cross-file-addressing) |
| Keep a dashboard fresh | [Live data](Guide-Live-data) |
| Put a live diagram in my own web page | [Dev quickstart](Dev-Quickstart) |
| Look up syntax / an error code / a URL parameter | [Syntax summary](Ref-Syntax-summary) · [Error messages](Ref-Error-messages) · [URL parameters](Ref-Keyboard-and-URL-parameters) |
| Look up a symbol or line — what it means, what it accepts | [Every element kind & relation](Ref-Element-reference) |
| Get unstuck | [FAQ](FAQ) · [Troubleshooting](Troubleshooting) |
| Look up a word I don't know | [Glossary](Glossary) |

---

*Status: the wiki now covers getting started, all twenty diagram-type pages, the authoring-skills guides, the developers section, reference and help. Something wrong or confusing? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

Applies to DDN 0.7.x.

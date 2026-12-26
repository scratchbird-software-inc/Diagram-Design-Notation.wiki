Guide

# Bring your diagrams with you.

You do not have to start again. DDN reads the files other diagram tools save, turns them into DDN, and checks the result. Pick the tool you come from.

### [Coming from Mermaid?](DDN-guide-from-mermaid)

Mermaid text (`.mmd`): 20 diagram types

Becomes 20 kinds of DDN diagram

### [Coming from Graphviz DOT?](DDN-guide-from-dot)

DOT graphs (`.dot`, `.gv`)

Becomes a boxes-and-connections diagram or a flowchart

### [Coming from PlantUML?](DDN-guide-from-plantuml)

PlantUML text (`.puml`): 20 diagram kinds

Becomes 20 kinds of DDN diagram

### [Coming from Structurizr DSL?](DDN-guide-from-structurizr)

Structurizr workspaces (`.dsl`)

Becomes C4 context, container, component, dynamic and deployment diagrams

### [Coming from BPMN 2.0 XML?](DDN-guide-from-bpmn)

BPMN files (`.bpmn`) from Camunda, Bizagi, Signavio, bpmn.io and others

Becomes a BPMN process diagram, with your layout kept

### [Coming from GraphML?](DDN-guide-from-graphml)

GraphML graphs (`.graphml`) from yEd, Gephi, NetworkX and others

Becomes a boxes-and-connections diagram, with your layout kept

### [Coming from draw.io?](DDN-guide-from-drawio)

draw.io files (`.drawio`, also compressed) from diagrams.net and the desktop app

Becomes a boxes-and-connections diagram, with your layout kept

## How to convert a file

- **The converter page:** open [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html) , choose the format, paste the text or open the file, and press Convert. You get DDN text and a short report of anything that was approximated or left out. Nothing is uploaded.

- **The command line:** `node ddn-convert.mjs <format> <file> > out.ddn` (Node 18 or newer), where the format is `mermaid`, `dot`, `plantuml`, `structurizr`, `bpmn`, `graphml` or `drawio`. The report goes to standard error, and `--list` shows what each format reads. Get the file on the [download page](DDN-download) .

- **In the designer:** for Mermaid, **File › Import from Mermaid…**.

## What every converter promises

- **Meaning comes across.** Every box, line, label, message, member, state, task and group you drew.

- **Nothing is guessed.** If something has no counterpart in DDN, the converter says so, with the line it came from, and leaves it out. It never invents a meaning.

- **You get a report.** It lists what was approximated, what was left out, and why.

- **The result is checked.** Every conversion is verified by the DDN verifier before it is offered.

- **Positions.** DDN lays most diagrams out itself, the same way every time. BPMN, GraphML and draw.io files that record where each shape sits keep those positions (pinned).

- **Styling is DDN's.** Colours, fonts and line styles are reported rather than copied, because DDN styles by diagram type and by your own settings.

- **Files are never trusted.** The readers never load a DOCTYPE or an outside file, and a broken file never stops the converter: you get what could be read, and a report of where it stopped.

## What each format becomes

| Format | Reads | Becomes |
| --- | --- | --- |
| [Mermaid](DDN-guide-from-mermaid) | Mermaid text (`.mmd`): 20 diagram types | Flowcharts, sequence, class, state, ER, Gantt, mind maps, timelines, journeys, charts, C4, requirements and more, each as the DDN diagram type that fits it. |
| [Graphviz DOT](DDN-guide-from-dot) | DOT graphs (`.dot`, `.gv`) | A general DDN diagram of boxes and connections, or a documented flowchart when the graph uses flowchart shapes; clusters become groups. |
| [PlantUML](DDN-guide-from-plantuml) | PlantUML text (`.puml`): 20 diagram kinds | Sequence, class, object, entity, activity, state, use case, component, deployment, timing, C4, mind map, WBS, Gantt, JSON, YAML, network, Chen ER, Salt wireframes and EBNF. |
| [Structurizr DSL](DDN-guide-from-structurizr) | Structurizr workspaces (`.dsl`) | The system context, container, component, dynamic and deployment views, each as a C4 diagram. |
| [BPMN 2.0 XML](DDN-guide-from-bpmn) | BPMN files (`.bpmn`) from Camunda, Bizagi, Signavio, bpmn.io and others | A full BPMN process diagram with pools, lanes, events, gateways and data, or a choreography or conversation diagram. |
| [GraphML](DDN-guide-from-graphml) | GraphML graphs (`.graphml`) from yEd, Gephi, NetworkX and others | A general DDN diagram of boxes and connections, with node data as a table and groups as groups. |
| [draw.io](DDN-guide-from-drawio) | draw.io files (`.drawio`, also compressed) from diagrams.net and the desktop app | A general DDN diagram of boxes and connections, with arrowheads, labels, custom properties, and containers and swimlanes as groups. |

## More formats

If the tool you use is not here, [tell us](DDN-contact) : every format in this list started as someone asking.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/bring-your-diagrams.html). Current contract: `ddn-next-1`, utility API 1.0.

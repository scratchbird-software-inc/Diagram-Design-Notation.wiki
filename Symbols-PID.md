# P&ID symbol library (pid-common@1)

ISA-5.1-style common set: instrument bubbles with mount variants, valves and actuators, pumps, vessels, exchangers and a signal line-style reference. The ISA-5.1 document is not in hand; forms follow well-known public renderings. No dedicated profile — bind per node with `x_icon`. See them in a real diagram: `examples/basics/104-pid-symbols.ddn`.

This is a **ddn-icon-pack@1** pack — the open [icon pack specification](Guide-Icon-packs) (manifest, grid, binding and sanitization rules) governs how it is made and loaded.

**Common-practice rendering — compliance against the governing standard pending document review.**

Every icon is stroke SVG on a 24×24 grid (1.6 stroke), passes the sanitization rules (no scripts, foreignObject, event handlers or external references) and is far under the 20 KiB asset cap. Bind an icon to any node: `x_icon: { library: "pid-common@1", icon: "<id>" }`. License: **GPL-2.0-or-later** — DDN contributors (agent-drawn artwork).

## Symbol table (36 icons)

| Symbol | Id | Name | Default kinds |
| --- | --- | --- | --- |
| ![Instrument — field mounted](assets/icons/pid-common-1/instrument-field.svg) | `instrument-field` | Instrument — field mounted | — (`x_icon` only) |
| ![Instrument — panel mounted](assets/icons/pid-common-1/instrument-panel.svg) | `instrument-panel` | Instrument — panel mounted | — (`x_icon` only) |
| ![Instrument — shared display](assets/icons/pid-common-1/instrument-shared.svg) | `instrument-shared` | Instrument — shared display | — (`x_icon` only) |
| ![Instrument — DCS](assets/icons/pid-common-1/instrument-dcs.svg) | `instrument-dcs` | Instrument — DCS | — (`x_icon` only) |
| ![Instrument — PLC](assets/icons/pid-common-1/instrument-plc.svg) | `instrument-plc` | Instrument — PLC | — (`x_icon` only) |
| ![Instrument — inline](assets/icons/pid-common-1/instrument-inline.svg) | `instrument-inline` | Instrument — inline | — (`x_icon` only) |
| ![Gate valve](assets/icons/pid-common-1/valve-gate.svg) | `valve-gate` | Gate valve | — (`x_icon` only) |
| ![Globe valve](assets/icons/pid-common-1/valve-globe.svg) | `valve-globe` | Globe valve | — (`x_icon` only) |
| ![Ball valve](assets/icons/pid-common-1/valve-ball.svg) | `valve-ball` | Ball valve | — (`x_icon` only) |
| ![Butterfly valve](assets/icons/pid-common-1/valve-butterfly.svg) | `valve-butterfly` | Butterfly valve | — (`x_icon` only) |
| ![Check valve](assets/icons/pid-common-1/valve-check.svg) | `valve-check` | Check valve | — (`x_icon` only) |
| ![Control valve (diaphragm actuator)](assets/icons/pid-common-1/valve-control.svg) | `valve-control` | Control valve (diaphragm actuator) | — (`x_icon` only) |
| ![Needle valve](assets/icons/pid-common-1/valve-needle.svg) | `valve-needle` | Needle valve | — (`x_icon` only) |
| ![Three-way valve](assets/icons/pid-common-1/valve-three-way.svg) | `valve-three-way` | Three-way valve | — (`x_icon` only) |
| ![Relief valve (spring)](assets/icons/pid-common-1/valve-relief.svg) | `valve-relief` | Relief valve (spring) | — (`x_icon` only) |
| ![Diaphragm actuator](assets/icons/pid-common-1/actuator-diaphragm.svg) | `actuator-diaphragm` | Diaphragm actuator | — (`x_icon` only) |
| ![Motor actuator](assets/icons/pid-common-1/actuator-motor.svg) | `actuator-motor` | Motor actuator | — (`x_icon` only) |
| ![Solenoid actuator](assets/icons/pid-common-1/actuator-solenoid.svg) | `actuator-solenoid` | Solenoid actuator | — (`x_icon` only) |
| ![Manual actuator (handwheel)](assets/icons/pid-common-1/actuator-manual.svg) | `actuator-manual` | Manual actuator (handwheel) | — (`x_icon` only) |
| ![Centrifugal pump](assets/icons/pid-common-1/pump-centrifugal.svg) | `pump-centrifugal` | Centrifugal pump | — (`x_icon` only) |
| ![Positive-displacement pump](assets/icons/pid-common-1/pump-displacement.svg) | `pump-displacement` | Positive-displacement pump | — (`x_icon` only) |
| ![Compressor](assets/icons/pid-common-1/compressor.svg) | `compressor` | Compressor | — (`x_icon` only) |
| ![Vertical vessel](assets/icons/pid-common-1/vessel-vertical.svg) | `vessel-vertical` | Vertical vessel | — (`x_icon` only) |
| ![Horizontal vessel](assets/icons/pid-common-1/vessel-horizontal.svg) | `vessel-horizontal` | Horizontal vessel | — (`x_icon` only) |
| ![Tank with cone roof](assets/icons/pid-common-1/tank-roof.svg) | `tank-roof` | Tank with cone roof | — (`x_icon` only) |
| ![Heat exchanger](assets/icons/pid-common-1/heat-exchanger.svg) | `heat-exchanger` | Heat exchanger | — (`x_icon` only) |
| ![Plate heat exchanger](assets/icons/pid-common-1/exchanger-plate.svg) | `exchanger-plate` | Plate heat exchanger | — (`x_icon` only) |
| ![Agitated vessel](assets/icons/pid-common-1/mixer.svg) | `mixer` | Agitated vessel | — (`x_icon` only) |
| ![Strainer / filter](assets/icons/pid-common-1/strainer.svg) | `strainer` | Strainer / filter | — (`x_icon` only) |
| ![Flow direction arrow](assets/icons/pid-common-1/flow-arrow.svg) | `flow-arrow` | Flow direction arrow | — (`x_icon` only) |
| ![Signal line — process (solid)](assets/icons/pid-common-1/line-process.svg) | `line-process` | Signal line — process (solid) | — (`x_icon` only) |
| ![Signal line — pneumatic](assets/icons/pid-common-1/line-pneumatic.svg) | `line-pneumatic` | Signal line — pneumatic | — (`x_icon` only) |
| ![Signal line — electric](assets/icons/pid-common-1/line-electric.svg) | `line-electric` | Signal line — electric | — (`x_icon` only) |
| ![Signal line — hydraulic](assets/icons/pid-common-1/line-hydraulic.svg) | `line-hydraulic` | Signal line — hydraulic | — (`x_icon` only) |
| ![Signal line — data link](assets/icons/pid-common-1/line-datalink.svg) | `line-datalink` | Signal line — data link | — (`x_icon` only) |
| ![Tag plate (two compartments)](assets/icons/pid-common-1/tag-plate.svg) | `tag-plate` | Tag plate (two compartments) | — (`x_icon` only) |

## More like this

- [Icon diagrams](Diagrams-Icons) · [Authoring icon packs](Guide-Icon-packs) · [Network diagrams](Diagrams-Networks) · [VSM maps](Diagrams-VSM)

# Electrical symbol library (electrical-common@1)

IEC 60617-style common set: passives, semiconductors, sources, switchgear, and logic gates in distinct-shape form. The IEC 60617 document is not in hand; forms follow well-known public renderings. Primary orientation only. No dedicated profile — bind per node with `x_icon`. See them in a real diagram: `examples/basics/105-electrical-symbols.ddn`.

This is a **ddn-icon-pack@1** pack — the open [icon pack specification](Guide-Icon-packs) (manifest, grid, binding and sanitization rules) governs how it is made and loaded.

**Common-practice rendering — compliance against the governing standard pending document review.**

Every icon is stroke SVG on a 24×24 grid (1.6 stroke), passes the sanitization rules (no scripts, foreignObject, event handlers or external references) and is far under the 20 KiB asset cap. Bind an icon to any node: `x_icon: { library: "electrical-common@1", icon: "<id>" }`. License: **GPL-2.0-or-later** — DDN contributors (agent-drawn artwork).

## Symbol table (32 icons)

| Symbol | Id | Name | Default kinds |
| --- | --- | --- | --- |
| ![Resistor (box form)](assets/icons/electrical-common-1/resistor.svg) | `resistor` | Resistor (box form) | — (`x_icon` only) |
| ![Resistor (zigzag form)](assets/icons/electrical-common-1/resistor-zigzag.svg) | `resistor-zigzag` | Resistor (zigzag form) | — (`x_icon` only) |
| ![Capacitor](assets/icons/electrical-common-1/capacitor.svg) | `capacitor` | Capacitor | — (`x_icon` only) |
| ![Capacitor, polarized](assets/icons/electrical-common-1/capacitor-polarized.svg) | `capacitor-polarized` | Capacitor, polarized | — (`x_icon` only) |
| ![Inductor](assets/icons/electrical-common-1/inductor.svg) | `inductor` | Inductor | — (`x_icon` only) |
| ![Diode](assets/icons/electrical-common-1/diode.svg) | `diode` | Diode | — (`x_icon` only) |
| ![LED](assets/icons/electrical-common-1/led.svg) | `led` | LED | — (`x_icon` only) |
| ![Zener diode](assets/icons/electrical-common-1/zener.svg) | `zener` | Zener diode | — (`x_icon` only) |
| ![Transistor NPN](assets/icons/electrical-common-1/transistor-npn.svg) | `transistor-npn` | Transistor NPN | — (`x_icon` only) |
| ![Transistor PNP](assets/icons/electrical-common-1/transistor-pnp.svg) | `transistor-pnp` | Transistor PNP | — (`x_icon` only) |
| ![Ground](assets/icons/electrical-common-1/ground.svg) | `ground` | Ground | — (`x_icon` only) |
| ![Chassis ground](assets/icons/electrical-common-1/ground-chassis.svg) | `ground-chassis` | Chassis ground | — (`x_icon` only) |
| ![Battery](assets/icons/electrical-common-1/battery.svg) | `battery` | Battery | — (`x_icon` only) |
| ![Switch, normally open](assets/icons/electrical-common-1/switch-no.svg) | `switch-no` | Switch, normally open | — (`x_icon` only) |
| ![Switch, normally closed](assets/icons/electrical-common-1/switch-nc.svg) | `switch-nc` | Switch, normally closed | — (`x_icon` only) |
| ![Switch, changeover](assets/icons/electrical-common-1/switch-changeover.svg) | `switch-changeover` | Switch, changeover | — (`x_icon` only) |
| ![Relay (coil + contact)](assets/icons/electrical-common-1/relay.svg) | `relay` | Relay (coil + contact) | — (`x_icon` only) |
| ![Fuse](assets/icons/electrical-common-1/fuse.svg) | `fuse` | Fuse | — (`x_icon` only) |
| ![Transformer](assets/icons/electrical-common-1/transformer.svg) | `transformer` | Transformer | — (`x_icon` only) |
| ![Motor](assets/icons/electrical-common-1/motor.svg) | `motor` | Motor | — (`x_icon` only) |
| ![Generator](assets/icons/electrical-common-1/generator.svg) | `generator` | Generator | — (`x_icon` only) |
| ![Lamp](assets/icons/electrical-common-1/lamp.svg) | `lamp` | Lamp | — (`x_icon` only) |
| ![Connector / terminal](assets/icons/electrical-common-1/terminal.svg) | `terminal` | Connector / terminal | — (`x_icon` only) |
| ![Wire junction](assets/icons/electrical-common-1/junction-dot.svg) | `junction-dot` | Wire junction | — (`x_icon` only) |
| ![Wire crossover (no connection)](assets/icons/electrical-common-1/crossover-hop.svg) | `crossover-hop` | Wire crossover (no connection) | — (`x_icon` only) |
| ![Operational amplifier](assets/icons/electrical-common-1/op-amp.svg) | `op-amp` | Operational amplifier | — (`x_icon` only) |
| ![AND gate](assets/icons/electrical-common-1/gate-and.svg) | `gate-and` | AND gate | — (`x_icon` only) |
| ![OR gate](assets/icons/electrical-common-1/gate-or.svg) | `gate-or` | OR gate | — (`x_icon` only) |
| ![NOT gate](assets/icons/electrical-common-1/gate-not.svg) | `gate-not` | NOT gate | — (`x_icon` only) |
| ![NAND gate](assets/icons/electrical-common-1/gate-nand.svg) | `gate-nand` | NAND gate | — (`x_icon` only) |
| ![NOR gate](assets/icons/electrical-common-1/gate-nor.svg) | `gate-nor` | NOR gate | — (`x_icon` only) |
| ![XOR gate](assets/icons/electrical-common-1/gate-xor.svg) | `gate-xor` | XOR gate | — (`x_icon` only) |

## More like this

- [Icon diagrams](Diagrams-Icons) · [Authoring icon packs](Guide-Icon-packs) · [Network diagrams](Diagrams-Networks) · [VSM maps](Diagrams-VSM)

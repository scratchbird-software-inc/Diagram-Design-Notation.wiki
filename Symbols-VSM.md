# VSM symbol library (vsm-symbols@1)

Value-stream mapping symbols — an artwork upgrade over the built-in simple VSM glyphs. Default bindings: vsm.process/customer/control/inventory/supermarket/kaizen/operator; the rest bind per node with `x_icon`. See them in a real map: `examples/basics/102-vsm-symbols.ddn`.

This is a **ddn-icon-pack@1** pack — the open [icon pack specification](Guide-Icon-packs) (manifest, grid, binding and sanitization rules) governs how it is made and loaded.

**Common-practice rendering — compliance against the governing standard pending document review.**

Every icon is stroke SVG on a 24×24 grid (1.6 stroke), passes the sanitization rules (no scripts, foreignObject, event handlers or external references) and is far under the 20 KiB asset cap. Bind an icon to any node: `x_icon: { library: "vsm-symbols@1", icon: "<id>" }`. License: **GPL-2.0-or-later** — DDN contributors (agent-drawn artwork).

## Symbol table (16 icons)

| Symbol | Id | Name | Default kinds |
| --- | --- | --- | --- |
| ![Process box](assets/icons/vsm-symbols-1/process.svg) | `process` | Process box | `vsm.process` |
| ![Customer (factory)](assets/icons/vsm-symbols-1/customer.svg) | `customer` | Customer (factory) | `vsm.customer` |
| ![Supplier (factory)](assets/icons/vsm-symbols-1/supplier.svg) | `supplier` | Supplier (factory) | — (`x_icon` only) |
| ![Production control](assets/icons/vsm-symbols-1/production-control.svg) | `production-control` | Production control | `vsm.control` |
| ![Inventory](assets/icons/vsm-symbols-1/inventory.svg) | `inventory` | Inventory | `vsm.inventory` |
| ![Supermarket](assets/icons/vsm-symbols-1/supermarket.svg) | `supermarket` | Supermarket | `vsm.supermarket` |
| ![FIFO lane](assets/icons/vsm-symbols-1/fifo-lane.svg) | `fifo-lane` | FIFO lane | — (`x_icon` only) |
| ![Truck shipment](assets/icons/vsm-symbols-1/truck.svg) | `truck` | Truck shipment | — (`x_icon` only) |
| ![Push arrow](assets/icons/vsm-symbols-1/push-arrow.svg) | `push-arrow` | Push arrow | — (`x_icon` only) |
| ![Pull arrow](assets/icons/vsm-symbols-1/pull.svg) | `pull` | Pull arrow | — (`x_icon` only) |
| ![Electronic information](assets/icons/vsm-symbols-1/einfo.svg) | `einfo` | Electronic information | — (`x_icon` only) |
| ![Manual information](assets/icons/vsm-symbols-1/minfo.svg) | `minfo` | Manual information | — (`x_icon` only) |
| ![Kaizen burst](assets/icons/vsm-symbols-1/kaizen.svg) | `kaizen` | Kaizen burst | `vsm.kaizen` |
| ![Operator](assets/icons/vsm-symbols-1/operator.svg) | `operator` | Operator | `vsm.operator` |
| ![Timeline ladder](assets/icons/vsm-symbols-1/timeline.svg) | `timeline` | Timeline ladder | — (`x_icon` only) |
| ![Safety / buffer stock](assets/icons/vsm-symbols-1/safety-stock.svg) | `safety-stock` | Safety / buffer stock | — (`x_icon` only) |

## More like this

- [Icon diagrams](Diagrams-Icons) · [Authoring icon packs](Guide-Icon-packs) · [Network diagrams](Diagrams-Networks) · [VSM maps](Diagrams-VSM)

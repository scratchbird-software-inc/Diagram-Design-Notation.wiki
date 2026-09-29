# Network symbol library (network-generic@1)

Generic network infrastructure glyphs — no vendor packs (Cisco/AWS/Azure/GCP), licensing diligence pending. Default bindings: network.bus→cloud, network.switch→switch, network.server→server, network.rack→database; the rest bind per node with `x_icon`. See them in a real diagram: `examples/basics/103-network-symbols.ddn`.

This is a **ddn-icon-pack@1** pack — the open [icon pack specification](Guide-Icon-packs) (manifest, grid, binding and sanitization rules) governs how it is made and loaded.

**Common-practice rendering — compliance against the governing standard pending document review.**

Every icon is stroke SVG on a 24×24 grid (1.6 stroke), passes the sanitization rules (no scripts, foreignObject, event handlers or external references) and is far under the 20 KiB asset cap. Bind an icon to any node: `x_icon: { library: "network-generic@1", icon: "<id>" }`. License: **GPL-2.0-or-later** — DDN contributors (agent-drawn artwork).

## Symbol table (20 icons)

| Symbol | Id | Name | Default kinds |
| --- | --- | --- | --- |
| ![Router](assets/icons/network-generic-1/router.svg) | `router` | Router | — (`x_icon` only) |
| ![Switch](assets/icons/network-generic-1/switch.svg) | `switch` | Switch | `network.switch` |
| ![Firewall](assets/icons/network-generic-1/firewall.svg) | `firewall` | Firewall | — (`x_icon` only) |
| ![Load balancer](assets/icons/network-generic-1/load-balancer.svg) | `load-balancer` | Load balancer | — (`x_icon` only) |
| ![Server](assets/icons/network-generic-1/server.svg) | `server` | Server | `network.server` |
| ![Database](assets/icons/network-generic-1/database.svg) | `database` | Database | `network.rack` |
| ![Storage array](assets/icons/network-generic-1/storage.svg) | `storage` | Storage array | — (`x_icon` only) |
| ![Cloud](assets/icons/network-generic-1/cloud.svg) | `cloud` | Cloud | `network.bus` |
| ![User](assets/icons/network-generic-1/user.svg) | `user` | User | — (`x_icon` only) |
| ![Workstation](assets/icons/network-generic-1/workstation.svg) | `workstation` | Workstation | — (`x_icon` only) |
| ![Laptop](assets/icons/network-generic-1/laptop.svg) | `laptop` | Laptop | — (`x_icon` only) |
| ![Desk phone](assets/icons/network-generic-1/phone.svg) | `phone` | Desk phone | — (`x_icon` only) |
| ![Mobile phone](assets/icons/network-generic-1/mobile.svg) | `mobile` | Mobile phone | — (`x_icon` only) |
| ![Printer](assets/icons/network-generic-1/printer.svg) | `printer` | Printer | — (`x_icon` only) |
| ![Wireless access point](assets/icons/network-generic-1/wifi-ap.svg) | `wifi-ap` | Wireless access point | — (`x_icon` only) |
| ![Antenna](assets/icons/network-generic-1/antenna.svg) | `antenna` | Antenna | — (`x_icon` only) |
| ![Globe / WAN](assets/icons/network-generic-1/globe.svg) | `globe` | Globe / WAN | — (`x_icon` only) |
| ![Link segment](assets/icons/network-generic-1/link.svg) | `link` | Link segment | — (`x_icon` only) |
| ![Wireless link](assets/icons/network-generic-1/link-wireless.svg) | `link-wireless` | Wireless link | — (`x_icon` only) |
| ![Hub / star centre](assets/icons/network-generic-1/hub.svg) | `hub` | Hub / star centre | — (`x_icon` only) |

## More like this

- [Icon diagrams](Diagrams-Icons) · [Authoring icon packs](Guide-Icon-packs) · [Network diagrams](Diagrams-Networks) · [VSM maps](Diagrams-VSM)

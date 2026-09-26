# Reference — Deployment & infrastructure kinds

These kinds are the physical world: clouds, regions, zones, hosts, containers, volumes, devices. They answer "where does it actually run?" Draw them for deployment views, network overviews and residency conversations — and remember a box around boxes only means a boundary if a kind says so.

This page lists every **Deployment** element kind in DDN — 20 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Architecture Advanced](Diagrams-Architecture-Advanced) · [Networks](Diagrams-Networks) · [Isometric](Diagrams-Isometric). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Cloud provider / cloud scope (`cloud`)](#cloud-provider-/-cloud-scope-cloud)
- [Cloud account / subscription (`cloud_account`)](#cloud-account-/-subscription-cloud_account)
- [Region / geography (`region`)](#region-/-geography-region)
- [Availability / fault zone (`zone`)](#availability-/-fault-zone-zone)
- [Local site / data centre (`site`)](#local-site-/-data-centre-site)
- [Network / connectivity zone (`network`)](#network-/-connectivity-zone-network)
- [Cluster (`cluster`)](#cluster-cluster)
- [Database / storage service instance (`service`)](#database-/-storage-service-instance-service)
- [Host / machine / VM (`host`)](#host-/-machine-/-vm-host)
- [Container / process instance (`container`)](#container-/-process-instance-container)
- [Volume / tablespace / filegroup (`volume`)](#volume-/-tablespace-/-filegroup-volume)
- [Edge device / sensor (`device`)](#edge-device-/-sensor-device)
- [Environment (`environment`)](#environment-environment)
- [Security / trust zone (`security_zone`)](#security-/-trust-zone-security_zone)
- [Technology node (`archi.technology_node`)](#technology-node-architechnology_node)
- [Technology service (`archi.technology_service`)](#technology-service-architechnology_service)
- [Network bus (`network.bus`)](#network-bus-networkbus)
- [Network switch (`network.switch`)](#network-switch-networkswitch)
- [Network server (`network.server`)](#network-server-networkserver)
- [Equipment rack (`network.rack`)](#equipment-rack-networkrack)

---

### Cloud provider / cloud scope (`cloud`)

![The Cloud provider / cloud scope symbol](assets/kinds/cloud.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A declared cloud hosting scope; managed status is a separate property.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Cloud provider / cloud scope (cloud) on its own, drawn by the default graph view.
data demo {
    object example "Cloud provider / cloud scope" { kind: cloud; }
}

view picture "Cloud provider / cloud scope" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Cloud account / subscription (`cloud_account`)

![The Cloud account / subscription symbol](assets/kinds/cloud_account.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An administrative cloud resource scope with explicit owner and policy.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Cloud account / subscription (cloud_account) on its own, drawn by the default graph view.
data demo {
    object example "Cloud account / subscription" { kind: cloud_account; }
}

view picture "Cloud account / subscription" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Region / geography (`region`)

![The Region / geography symbol](assets/kinds/region.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A declared geographical or regional placement scope.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Region / geography (region) on its own, drawn by the default graph view.
data demo {
    object example "Region / geography" { kind: region; }
}

view picture "Region / geography" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Availability / fault zone (`zone`)

![The Availability / fault zone symbol](assets/kinds/zone.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A declared failure or availability boundary whose guarantees need metadata.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Availability / fault zone (zone) on its own, drawn by the default graph view.
data demo {
    object example "Availability / fault zone" { kind: zone; }
}

view picture "Availability / fault zone" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Local site / data centre (`site`)

![The Local site / data centre symbol](assets/kinds/site.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An on-premises or other site scope, distinct from a software namespace.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Local site / data centre (site) on its own, drawn by the default graph view.
data demo {
    object example "Local site / data centre" { kind: site; }
}

view picture "Local site / data centre" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Network / connectivity zone (`network`)

![The Network / connectivity zone symbol](assets/kinds/network.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A connectivity or network-scope boundary; not inferred from drawing overlap.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Network / connectivity zone (network) on its own, drawn by the default graph view.
data demo {
    object example "Network / connectivity zone" { kind: network; }
}

view picture "Network / connectivity zone" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Cluster (`cluster`)

![The Cluster symbol](assets/kinds/cluster.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A coordinated group of service or compute instances.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Cluster (cluster) on its own, drawn by the default graph view.
data demo {
    object example "Cluster" { kind: cluster; }
}

view picture "Cluster" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Database / storage service instance (`service`)

![The Database / storage service instance symbol](assets/kinds/service.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A deployed service endpoint hosting or exposing resources.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Database / storage service instance (service) on its own, drawn by the default graph view.
data demo {
    object example "Database / storage service instance" { kind: service; }
}

view picture "Database / storage service instance" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Host / machine / VM (`host`)

![The Host / machine / VM symbol](assets/kinds/host.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A compute placement instance, not a database schema.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Host / machine / VM (host) on its own, drawn by the default graph view.
data demo {
    object example "Host / machine / VM" { kind: host; }
}

view picture "Host / machine / VM" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Container / process instance (`container`)

![The Container / process instance symbol](assets/kinds/container.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A runtime placement instance with its orchestration context declared.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Container / process instance (container) on its own, drawn by the default graph view.
data demo {
    object example "Container / process instance" { kind: container; }
}

view picture "Container / process instance" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Volume / tablespace / filegroup (`volume`)

![The Volume / tablespace / filegroup symbol](assets/kinds/volume.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A physical or logical storage-allocation resource with platform scope.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Volume / tablespace / filegroup (volume) on its own, drawn by the default graph view.
data demo {
    object example "Volume / tablespace / filegroup" { kind: volume; }
}

view picture "Volume / tablespace / filegroup" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Edge device / sensor (`device`)

![The Edge device / sensor symbol](assets/kinds/device.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A local data-producing or data-storing device.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Edge device / sensor (device) on its own, drawn by the default graph view.
data demo {
    object example "Edge device / sensor" { kind: device; }
}

view picture "Edge device / sensor" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Environment (`environment`)

![The Environment symbol](assets/kinds/environment.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** Development, test, staging, production or another explicitly named scope.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Environment (environment) on its own, drawn by the default graph view.
data demo {
    object example "Environment" { kind: environment; }
}

view picture "Environment" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Security / trust zone (`security_zone`)

![The Security / trust zone symbol](assets/kinds/security_zone.svg)

**What it looks like.** Drawn as a frame shape in the Deployment family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A security scope requiring explicit policy; not implied by location.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Security / trust zone (security_zone) on its own, drawn by the default graph view.
data demo {
    object example "Security / trust zone" { kind: security_zone; }
}

view picture "Security / trust zone" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Technology node (`archi.technology_node`)

![The Technology node symbol](assets/kinds/archi-technology_node.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Technology node — a deployment kind..

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Technology node (archi.technology_node) on its own, drawn by the default graph view.
data demo {
    object example "Technology node" { kind: "archi.technology_node"; }
}

view picture "Technology node" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Technology service (`archi.technology_service`)

![The Technology service symbol](assets/kinds/archi-technology_service.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Technology service — a deployment kind..

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric).

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Technology service (archi.technology_service) on its own, drawn by the default graph view.
data demo {
    object example "Technology service" { kind: "archi.technology_service"; }
}

view picture "Technology service" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Network bus (`network.bus`)

![The Network bus symbol](assets/kinds/network-bus.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Network bus — a deployment kind..

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric); profiles such as `network.basic@1`, `network.rack@1`.

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Network bus (network.bus) on its own, drawn by the default graph view.
data demo {
    object example "Network bus" { kind: "network.bus"; }
}

view picture "Network bus" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Network switch (`network.switch`)

![The Network switch symbol](assets/kinds/network-switch.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Network switch — a deployment kind..

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric); profiles such as `network.basic@1`, `network.rack@1`.

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Network switch (network.switch) on its own, drawn by the default graph view.
data demo {
    object example "Network switch" { kind: "network.switch"; }
}

view picture "Network switch" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Network server (`network.server`)

![The Network server symbol](assets/kinds/network-server.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Network server — a deployment kind..

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric); profiles such as `network.basic@1`, `network.rack@1`.

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Network server (network.server) on its own, drawn by the default graph view.
data demo {
    object example "Network server" { kind: "network.server"; }
}

view picture "Network server" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Equipment rack (`network.rack`)

![The Equipment rack symbol](assets/kinds/network-rack.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Equipment rack — a deployment kind..

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced), [Networks](Diagrams-Networks), [Isometric](Diagrams-Isometric); profiles such as `network.basic@1`, `network.rack@1`.

**What you can add.** Everything optional: `provider`, `region`, `environment`, `location` (local/cloud/edge), `residency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Equipment rack (network.rack) on its own, drawn by the default graph view.
data demo {
    object example "Equipment rack" { kind: "network.rack"; }
}

view picture "Equipment rack" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

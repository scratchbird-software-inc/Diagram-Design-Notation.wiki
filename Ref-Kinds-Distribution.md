# Reference — Distribution & replication kinds

These kinds describe how one logical dataset is *spread out*: partitions, shards, replicas, caches, logs, routers. The careful distinction DDN keeps here is logical vs physical — a shard is a fragment of the data; a replica is a deployed copy of it. Use these for scaling and resilience designs.

This page lists every **Distribution** element kind in DDN — 10 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Architecture Advanced](Diagrams-Architecture-Advanced). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Partitioning rule (`partition_rule`)](#partitioning-rule-partition_rule)
- [Logical partition (`partition`)](#logical-partition-partition)
- [Shard (`shard`)](#shard-shard)
- [Placement binding (`placement`)](#placement-binding-placement)
- [Replica / deployed copy (`replica`)](#replica-/-deployed-copy-replica)
- [Replica set / replication group (`replica_set`)](#replica-set-/-replication-group-replica_set)
- [Co-location group (`colocation`)](#co-location-group-colocation)
- [Cache representation (`cache`)](#cache-representation-cache)
- [Durable log / journal (`log`)](#durable-log-/-journal-log)
- [Router / placement directory (`router`)](#router-/-placement-directory-router)

---

### Partitioning rule (`partition_rule`)

![The Partitioning rule symbol](assets/kinds/partition_rule.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A logical fragmentation policy with its key, method and version.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Partitioning rule (partition_rule) on its own, drawn by the default graph view.
data demo {
    object example "Partitioning rule" { kind: partition_rule; }
}

view picture "Partitioning rule" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Logical partition (`partition`)

![The Logical partition symbol](assets/kinds/partition.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A logical subset of a dataset; not inherently a deployment unit.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Logical partition (partition) on its own, drawn by the default graph view.
data demo {
    object example "Logical partition" { kind: partition; }
}

view picture "Logical partition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Shard (`shard`)

![The Shard symbol](assets/kinds/shard.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A distribution fragment identified separately from its deployed copies.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Shard (shard) on its own, drawn by the default graph view.
data demo {
    object example "Shard" { kind: shard; }
}

view picture "Shard" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Placement binding (`placement`)

![The Placement binding symbol](assets/kinds/placement.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An assignment of a resource or copy to an infrastructure scope.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Placement binding (placement) on its own, drawn by the default graph view.
data demo {
    object example "Placement binding" { kind: placement; }
}

view picture "Placement binding" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Replica / deployed copy (`replica`)

![The Replica / deployed copy symbol](assets/kinds/replica.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A distinct deployed copy linked to the represented logical data and source.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Replica / deployed copy (replica) on its own, drawn by the default graph view.
data demo {
    object example "Replica / deployed copy" { kind: replica; }
}

view picture "Replica / deployed copy" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Replica set / replication group (`replica_set`)

![The Replica set / replication group symbol](assets/kinds/replica_set.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A group of coordinated copies with explicit role and consistency policy.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Replica set / replication group (replica_set) on its own, drawn by the default graph view.
data demo {
    object example "Replica set / replication group" { kind: replica_set; }
}

view picture "Replica set / replication group" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Co-location group (`colocation`)

![The Co-location group symbol](assets/kinds/colocation.svg)

**What it looks like.** Drawn as a frame shape in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A declaration that related fragments should share placement or distribution.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Co-location group (colocation) on its own, drawn by the default graph view.
data demo {
    object example "Co-location group" { kind: colocation; }
}

view picture "Co-location group" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Cache representation (`cache`)

![The Cache representation symbol](assets/kinds/cache.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A replaceable representation with explicit population and invalidation rules.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Cache representation (cache) on its own, drawn by the default graph view.
data demo {
    object example "Cache representation" { kind: cache; }
}

view picture "Cache representation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Durable log / journal (`log`)

![The Durable log / journal symbol](assets/kinds/log.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A persisted ordered or partially ordered record whose scope is stated.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Durable log / journal (log) on its own, drawn by the default graph view.
data demo {
    object example "Durable log / journal" { kind: log; }
}

view picture "Durable log / journal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Router / placement directory (`router`)

![The Router / placement directory symbol](assets/kinds/router.svg)

**What it looks like.** Drawn as a titled card in the Distribution family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A routing or mapping resource that resolves a logical request to placements.

**Where it shows up.** diagram pages: [Architecture Advanced](Diagrams-Architecture-Advanced).

**What you can add.** Everything optional: `partition_key`, `partition_rule`, `distribution` (hash/range/list/…), `replication_factor`, `replica_role`, `consistency`, plus `description` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Router / placement directory (router) on its own, drawn by the default graph view.
data demo {
    object example "Router / placement directory" { kind: router; }
}

view picture "Router / placement directory" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

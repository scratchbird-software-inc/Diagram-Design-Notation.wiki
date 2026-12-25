![Free-form diagram: Boxes and lines you place yourself, for anything the other types do not cover.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/ddn-1.svg)

[Field guide](DDN-guide)  / Architecture, distribution and integration

# Shards and replicas — placement

A keyspace split into shards, each shard leading in one failure zone with replicas placed in the others.

[ddn@1](DDN-reference-profiles-ddn-1) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fshards-replicas.ddn&view=diagram&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fshards-replicas.ddn&view=diagram&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=field-guide%2Fsources%2Fshards-replicas.ddn&view=diagram&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/field-guide/sources/shards-replicas.ddn)

## Why use it?

Placement is a claim you can review: lose one zone and the diagram says which leaders move and which reads degrade.

## When it helps

Distributed data design: capacity planning, failure-mode review, migration planning.

## How to read it

- Shards are key ranges; "leads in" edges name the primary zone, "replica" edges the copies.

- Count copies per zone — two shards leading in the same zone concentrates failover risk.

## What you need

- The shards and their key ranges

- The failure zones

- The leader and replica placement

## Things to check

- Do not place all of a shard's copies in one zone — that is a backup, not replication.

- The router must know every shard; a range gap loses writes.

**Scope of this diagram**

Declared placement; consensus, failover timing and consistency levels are design decisions documented elsewhere.

## Work with the converted example

- Open the viewer and select `diagram`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/shards-replicas.html). Current contract: `ddn-next-1`, utility API 1.0.

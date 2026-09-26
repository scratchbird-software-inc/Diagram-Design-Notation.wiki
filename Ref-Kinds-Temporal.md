# Reference — Time & lifecycle kinds

These kinds capture data *at a time*: snapshots, backups, archives, timelines, recovery plans, retention rules. They make the difference between "a backup exists" and "a backup we can actually restore from" visible — coverage, window and policy are stated, not hoped for.

This page lists every **Temporal** element kind in DDN — 8 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Timelines](Diagrams-Timelines). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Data snapshot (`snapshot`)](#data-snapshot-snapshot)
- [Backup artifact (`backup`)](#backup-artifact-backup)
- [Archive dataset (`archive`)](#archive-dataset-archive)
- [Timeline / version branch (`timeline`)](#timeline-/-version-branch-timeline)
- [Recovery plan / recovery point (`recovery`)](#recovery-plan-/-recovery-point-recovery)
- [Time window / watermark definition (`window`)](#time-window-/-watermark-definition-window)
- [History representation (`history`)](#history-representation-history)
- [Retention / expiry definition (`retention`)](#retention-/-expiry-definition-retention)

---

### Data snapshot (`snapshot`)

![The Data snapshot symbol](assets/kinds/snapshot.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A captured data state with timestamp or version and consistency scope.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Data snapshot (snapshot) on its own, drawn by the default graph view.
data demo {
    object example "Data snapshot" { kind: snapshot; }
}

view picture "Data snapshot" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Backup artifact (`backup`)

![The Backup artifact symbol](assets/kinds/backup.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A recovery artifact with source, coverage, retention and restoration requirements.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Backup artifact (backup) on its own, drawn by the default graph view.
data demo {
    object example "Backup artifact" { kind: backup; }
}

view picture "Backup artifact" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Archive dataset (`archive`)

![The Archive dataset symbol](assets/kinds/archive.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A retained representation whose access and deletion policies are explicit.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Archive dataset (archive) on its own, drawn by the default graph view.
data demo {
    object example "Archive dataset" { kind: archive; }
}

view picture "Archive dataset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Timeline / version branch (`timeline`)

![The Timeline / version branch symbol](assets/kinds/timeline.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A branch or ordered history in a declared model or data-time domain.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Timeline / version branch (timeline) on its own, drawn by the default graph view.
data demo {
    object example "Timeline / version branch" { kind: timeline; }
}

view picture "Timeline / version branch" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Recovery plan / recovery point (`recovery`)

![The Recovery plan / recovery point symbol](assets/kinds/recovery.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A defined restoration target or procedure, not automatic query-time travel.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Recovery plan / recovery point (recovery) on its own, drawn by the default graph view.
data demo {
    object example "Recovery plan / recovery point" { kind: recovery; }
}

view picture "Recovery plan / recovery point" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Time window / watermark definition (`window`)

![The Time window / watermark definition symbol](assets/kinds/window.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A processing-time or event-time window with lateness and closure policy.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Time window / watermark definition (window) on its own, drawn by the default graph view.
data demo {
    object example "Time window / watermark definition" { kind: window; }
}

view picture "Time window / watermark definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### History representation (`history`)

![The History representation symbol](assets/kinds/history.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A representation retaining versions with explicitly named time axes.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One History representation (history) on its own, drawn by the default graph view.
data demo {
    object example "History representation" { kind: history; }
}

view picture "History representation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Retention / expiry definition (`retention`)

![The Retention / expiry definition symbol](assets/kinds/retention.svg)

**What it looks like.** Drawn as a titled card in the Temporal family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A data lifecycle rule with scope, exceptions and legal-hold interaction.

**Where it shows up.** diagram pages: [Timelines](Diagrams-Timelines).

**What you can add.** Everything optional: `snapshot_at`, `recovery_window`, `cadence`, plus `description`, `maturity` and `uid`.

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Retention / expiry definition (retention) on its own, drawn by the default graph view.
data demo {
    object example "Retention / expiry definition" { kind: retention; }
}

view picture "Retention / expiry definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

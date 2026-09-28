# Reuse — write it once, use it everywhere

Repetition is where diagram files go stale: the same two audit fields typed into twelve tables, the same enforcement copied onto nine relations, the same style block at the top of every file. DDN's answer is a family of **define-once, apply-many** tools. Pick the smallest one that kills your repetition.

## The reuse ladder

### 1. Formats and bundles (reuse *looks*)

A `format` block holds named presentation declarations — styles, layouts, page setups — and a **bundle** ties one of each into a named package. Views grab the whole look with one line: `format: @styles.technical;`. This is [the three parts](Guide-The-three-parts) working as intended: the look lives in one place, every view inherits it, and a view-local group overrides exactly the keys it names.

### 2. Field groups (reuse *columns*)

A top-level `fields` definition is a template for a `fields { }` group:

```
fields stamped {
    created_on { datatype: "date"; }
    created_by { datatype: "text"; }
}
```

Inside any table's fields: `use: @stamped;` — and the two fields appear exactly as if typed there. When "every table gets audit columns" changes, it changes once.

### 3. Relation property sets (reuse *rules*)

`relation_props` is the same idea for relation bodies:

```
relation_props governed { enforcement: database; x_owner: "team-registry"; }
…
ref plays_for "plays for" @player [zeromany] -> @team [one] { use: @governed; }
```

Governance policy in one named place, applied to every relation that follows it.

### 4. Presets (reuse *behaviour*)

`preset` covers anything an element or relation body can carry — including motion (`motion: pulse`, colours, speeds). Define a `gentle_pulse` once and every "alive" link in the file shares it.

### 5. Fragments (reuse *structure*)

A `fragment` is a chunk of data members included by reference — whole tables, small sub-models:

```
fragment audit_table {
    table audit_log "Audit log" { fields { created_on { datatype: "date"; } event { datatype: "text"; } } }
}
```

`use: @audit_table;` inside a data block expands it inline, identities exactly as handwritten.

**The rules that keep reuse honest:** expansion happens before indexing, so rendered output and validation are identical to the inline form; **local properties win** over presets; two presets fighting over one property is an error (`DDN-E017`) unless you settle it locally; and `version: N` on a definition is documentary only — a note for humans, not a gate.

### 6. Multi-file imports (reuse *across files*)

When a format or model serves several deliverables, move it to its own file:

```
// shared.ddn
ddn "0.5";
module "wiki.multi.shared";
format styles {
    notation core;
    style classic;
    layout roomy { algorithm: grid; gap: 90px; }
    bundle standard { notation: @core; style: @classic; layout: @roomy; }
}
```

```
// main.ddn
ddn "0.5";
import "shared.ddn" as shared;
module "wiki.multi.main";

data team {
    object coach "Coach" { kind: person; }
    object captain "Captain" { kind: person; }
    relation leads "leads" @coach -> @captain { kind: assoc; }
}

view hockey "One coach, one team" {
    data: [@team];
    format: @shared.styles.standard;
    projection { kind: graph; profile: "ddn@1"; }
}
```

Rules of the road: every file starts `ddn "0.5";`, imports sit before the first `module` header, paths are workspace-relative (`..` may not escape the root), and you reference across files as `@alias.path`. Validate the whole workspace from the entry: `cli.js check main.ddn --workspace <dir>`; ship one self-contained file with `cli.js bundle`. The tool's files drawer opens folders and workspace zips, and `?src=` links fetch the whole import closure — multi-file projects just work there.

**A quiet preference:** single-file self-contained is the default choice. Split only when reuse across deliverables justifies it — one file is the easiest thing to validate, email, and ship.

### 7. Drill-down nodes (reuse *whole views*)

A node can point at another view instead of duplicating its content: give it
`x_subdiagram: { view: "detail_view_id" }` and pick how the detail shows:

- **badge** (the default) — just a `↗ ref` badge in the corner. The detail
  stays a separate view you open on its own.
- **inline** — the detail view renders live, full fidelity, inside the node.
- **thumbnail** — the detail view renders live but *simplified*: only the
  shapes and edges, every bit of text suppressed. Great for "you can see the
  structure, zoom in to read it".

And **frozen** — `frozen: true` with a stored `snapshot` — embeds a stored
picture that never re-renders. It only changes when *you* (or your tooling)
rewrite the snapshot property, so a published document keeps the exact
thumbnail it shipped with, even while the detail view keeps evolving. One
level of nesting only; a frozen snapshot must be an SVG document (max 512
KiB). Example: `basics/90-drilldown.ddn` in the
[gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/).

## The complete reuse example

Everything at once — a field group, a relation property set, and a fragment. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.reuse.team";

// Templates defined once, applied with use: — expansion is exactly the
// handwritten inline form.
fields stamped {
    created_on { datatype: "date"; }
    created_by { datatype: "text"; }
}

relation_props governed {
    enforcement: database;
    x_owner: "team-registry";
}

fragment audit_table {
    table audit_log "Audit log" {
        fields {
            created_on { datatype: "date"; }
            event { datatype: "text"; }
        }
    }
}

data registry {
    use: @audit_table;
    table player "Player" {
        fields {
            use: @stamped;
            player_id { key: primary; }
            name;
        }
    }
    table team "Team" {
        fields {
            use: @stamped;
            team_id { key: primary; }
            name;
        }
    }
    ref plays_for "plays for" @player [zeromany] -> @team [one] { use: @governed; }
    ref logs "logs to" @team [one] -> @audit_log [zeromany] { use: @governed; }
}

view registry_erd "Team registry / ERD": @registry as "erd.crowfoot@1" {
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the full presets example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/74-reusable-presets.ddn&mode=explore)

**Gentle next steps:**

1. **Add a table.** Give it `use: @stamped;` and nothing else new — feel the two free fields.
2. **Change the policy.** Edit `governed`'s enforcement once and Apply — every governed relation follows.
3. **Go multi-file.** Move the three definitions into `shared.ddn`, import it, and check the workspace with the CLI. Notice the picture didn't move.

**Common mistakes:**

- **Preset fights.** Two presets setting the same property → `DDN-E017`. Decide locally (local wins) — that's the resolution, not a workaround.
- **Reuse below three.** The rule of thumb is ≥3 similar declarations before templating. A preset used once is indirection without payoff.
- **Fragments for everything.** Fragments are unparameterized — if every use needs a tweak, you wanted a convention, not a fragment.
- **Library files without views.** A shared file often declares no views of its own — that's why the examples index shows library files (like `shared.ddn`) with no "open in tool" link. Nothing is broken; open a file that *imports* it.

## Where next

- [Compact syntax](Guide-Compact-syntax) — shorthand vs templates: the two ways to stop repeating yourself.
- [The three parts](Guide-The-three-parts) — why bundles exist at all.
- [Syntax summary](Ref-Syntax-summary)

---

Applies to DDN 0.7.x.

# Reference — DDN syntax on one page

The cheat sheet. Everything here is expanded on in the guides — [The three parts](Guide-The-three-parts) for the idea, [Compact syntax](Guide-Compact-syntax) for the shorthand, [Reuse](Guide-Reuse) for templates. When in doubt, paste into the [tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html) and Apply: the error messages name the line.

## File skeleton

```
ddn "0.5";                          // header, always first
import "shared.ddn" as shared;      // optional, before the first module
module "my.project";                // this file's name, for references

// Top level holds exactly three declaration kinds:
data model { … }                    // the facts
format styles { … }                 // reusable looks
view overview "Title" { … }         // draw this data, this way
```

## Data — the facts

```
data model {
    object customer "Customer" { kind: table; uid: "stable-id";   // id, label, kind
        fields {
            field customer_id { key: primary; }
            field name;
        }
    }
    relation places "places" @customer -> @purchase { kind: ref;  // verb = kind:
        source_mark: one; target_mark: zeromany; }
}
```

- References: `@id`, `@block.id`, `@object.field`, `@alias.path` (imported files), `@module.id.path` (same file).
- Endpoints may be objects **or fields** (`@order.customer_id`).
- Meaning states: `missing` (not supplied), `null` (recorded empty), `undecided` (open decision), plus `not_applicable` and `conflicting`. Unquoted atoms; quoted forms are plain strings.

## Compact forms (identical meaning)

```
table customer "Customer" { fields { customer_id { key: primary; } name; } }
ref places "places" @customer [one] -> @purchase [zeromany] { enforcement: database; }
records metrics { columns: label, value, unit; label_column: label; row m1: "Alpha", 10, "ms"; }
view erd: @sales as "erd.crowfoot@1";            // data + projection in the header
```

## Reuse

```
fields stamped { created_on { datatype: "date"; } }        // field-group template
relation_props governed { enforcement: database; }         // relation-body template
preset gentle_pulse { motion: pulse; speed: 60; }          // any body properties
fragment audit_table { table audit_log "Audit log" { … } } // data-member include
// apply inside the matching context:
use: @stamped;   use: [@a, @b];
// local properties win; preset conflicts are DDN-E017
```

## Format and bundles

```
format styles {
    notation core;
    style classic;
    layout wires { algorithm: grid; gap: 80px; }
    publication screen { size: content; width: 1360px; height: 860px; overflow: warn; }
    legend words { mode: text; width: 280px; }
    bundle technical { notation: @core; style: @classic; layout: @wires; publication: @screen; legend: @words; }
}
```

`legend mode` choices: **text** (full names on the lines — default), **tokens** (short codes), **numbers** (numbered badges with a key), and **none** (no relation labels or badges at all — the label space is reclaimed and the key disappears, since there is nothing left to decode). The tool's **Relation labels** dropdown offers the same choices as a presentation overlay; it never edits your source.

## Views — the composition point

```
view overview "Title" {
    data: [@model];                    // required
    format: @styles.technical;         // optional bundle
    projection { kind: graph; profile: "ddn@1"; }     // or chart / matrix / geo / …
    select: all;                       // or [@a, @b];    exclude: [@c];
    spacing: loose;                    // tight|normal|loose|expanded
    layout { algorithm: layered; direction: down; }   // view-local overrides merge
    style { theme: dark; }
    legend: auto;  title: on;  footer: on;            // chrome visibility
    publication { size: content; fit: none; overflow: error; minimum_text: 8pt; }
    place @model.a { at: [0px, 0px]; }               // hard pin (last resort)
    route @model.r1 { source_side: south; via: [[100px, 200px]]; }
    frame edge "BOUNDARY" { members: [@model.a]; }
    subdiagram detail { view: @detailView; mode: reference; }
    description: "What this view is for.";
}
```

Chart projections bind records: `records: [@m.a, @m.b]; mark: bar; x: "x_record.label"; y: "x_record.value"; unit: "ms";`. Matrices take `rows:`/`columns:`/`relation:`/`value:`. The full option list per projection lives in [Ref-Diagram-types](Ref-Diagram-types).

## Motion

`relation … { kind: flow; motion: flow; marker: square; rate: 6; speed: 140; marker_color: "#B45309"; }` — or `motion: pulse;` for an edge glow. View-level `flow name "label" { steps: @a -> @b -> @c; }` declares a step-traceable hop sequence.

## Validation from the command line

```
node notation/cli/cli.js check model.ddn                  # parse + validate first view
node notation/cli/cli.js render model.ddn --out out.svg   # render
node notation/cli/cli.js render main.ddn --workspace dir  # multi-file workspace
node notation/cli/cli.js bundle main.ddn --workspace dir --out one.ddn
```

Errors are coded (`DDN0xx`, `DDN-PF0xx`, `DDN-PJ0xx`, `DDN-E0xx`) with the file and offset — the code is the answer, not noise. The common ones are decoded in [Ref-Error-messages](Ref-Error-messages).

## Where next

- [Ref-Diagram-types](Ref-Diagram-types) — all 98 profiles with examples.
- [Ref-Error-messages](Ref-Error-messages) — the top diagnostics, cause and fix.
- [Ref-Keyboard-and-URL-parameters](Ref-Keyboard-and-URL-parameters) — driving the tool.
- Canonical generated docs: [developers' docs on the site](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/docs/developers/embedding.html).

---

Applies to DDN 0.7.x.

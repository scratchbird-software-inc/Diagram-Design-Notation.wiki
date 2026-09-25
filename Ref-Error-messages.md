# Reference — the error messages you'll actually meet

DDN would rather complain clearly than draw something wrong. Every complaint is a **code** plus a message that names the file and the spot — the code is the answer, not noise. Here are the twenty-ish an author actually hits, what they mean in plain words, and the fix. (Drawn from the repo's own diagnostic-fix guidance; the ones marked ✓ we reproduced with the CLI while writing this page.)

The families: `DDN0xx` = language and references · `DDN-PF0xx` = profile rules (a diagram type enforcing its shapes) · `DDN-PJ0xx` = projection/binding rules (data into views) · `DDN-E0xx` = authoring-contract errors · `DDN-T1xx` = the tool's own surface · `DDN-W0xx` = warnings, not failures.

## Language and references

**DDN011 — Duplicate property** ✓
You wrote the same key twice in one body — classically `kind:` inside a typed declaration (`table customer { kind: table; }`).
*Fix:* remove the duplicate. Typed declarations and `kind:` are either/or.

**DDN020 — Bad import path**
Import paths are workspace-relative POSIX only: no scheme, no leading `/`, no backslashes, and `..` may not escape the workspace.
*Fix:* rewrite the path relative to the workspace root.

**DDN025 — Illegal top-level declaration**
Only `data`, `format` and `view` may sit at the top of a module.
*Fix:* move the construct inside one of those.

**DDN031 — Unresolved reference** ✓
An `@ref` points at nothing: typo, an id that was renamed, or the wrong path form. (Surfaces where you might expect DDN057.)
*Fix:* check spelling; use `@alias.path` for imports, `@module.id.path` for sibling sections. Labels are never references — see [Identity and renaming](Guide-Identity-and-renaming).

**DDN033 — Unknown property**
Only whitelisted keys are allowed on this declaration type (`x_*` extension keys always pass).
*Fix:* remove or rename the key — check the spelling first; it's usually that.

**DDN041 — View has no data** ✓
Every view needs `data: [@yourDataBlock];` — an array of data-block references.
*Fix:* add it.

**DDN042 — Illegal data child**
Inside data, only objects/relations (and friends, or their compact forms) are legal — e.g. a `fields` group holds only fields.
*Fix:* remove the offending child or move it where it belongs.

**DDN043 — format: must point at a bundle**
`format:` takes a whole bundle, not a single style or layout.
*Fix:* reference the `bundle` declaration, or use a direct concern ref like `layout: @x` instead.

**DDN056 — Unknown relationship kind** ✓
The verb isn't in the registry: `kind: teleports_to` isn't a thing.
*Fix:* use a registered verb keyword or alias; quote dotted profile verbs like `"uml.message"`.

## Text and page

**DDN071 — Text below the minimum** ✓
The smallest final text would fall below `publication.minimum_text` — the message names the implied minimum and tells you whether a bigger base font can still fix it or not. It's a readability floor, being kind to your readers.
*Fix:* enlarge the page (`width`/`height` or `size: content`), reduce content, shorten labels, or relax `minimum_text`. Rule of thumb: labels ≤ ~30 chars, dense graphs ≥ 1200 px wide.

## Profile rules (the diagram types defending themselves)

**DDN-PF001 — Unknown profile**
The profile id must match exactly, including the `@version` suffix.
*Fix:* copy it from [the profile table](Ref-Diagram-types) — e.g. `"erd.crowfoot@1"`.

**DDN-PF007 — Wrong participants for this profile** ✓
Each profile admits its own cast: flowcharts take `flow.*` only, C4 context takes person/system only, etc.
*Fix:* change the kinds, or narrow the view with `select:` (two zoom levels of one model = two views).

**DDN-PF009 — Decision needs named branches** ✓
A flowchart decision requires at least two explicitly named, distinct branches (`x_diagram: { branch: "approved" }`).
*Fix:* name every exit.

**DDN-PF010 — Broken reachability** ✓
Every flowchart symbol must be reachable from a start and able to reach an end. This one catches real process holes — a step nobody reaches, a path that dies.
*Fix:* connect the flow (or delete the orphan). Take it seriously; it's usually right.

## Projection and data binding

**DDN-PJ012 — Filter emptied the chart**
A filter may not reduce the selection to zero rows — that's a bug, not an empty state.
*Fix:* loosen the filter or add records. (The *intentional* empty state is `records: []`; see [Live data](Guide-Live-data).)

**DDN-PJ016 — RACI row rule broken** ✓
Every RACI row needs exactly one **A**, at least one **R**, and only R/A/C/I codes. The one-A rule is the whole point of the diagram.
*Fix:* assign one Accountable; demote the rest.

**DDN-PJ030 / PJ032 / PJ033 — Bad chart bindings**
Respectively: unknown mark; `y` bound to non-numbers; date `x` values that aren't real ISO `YYYY-MM-DD` strings.
*Fix:* pick a listed mark; put real JSON numbers (not strings) in the payloads; fix dates or use `x_type: category`.

**DDN-PJ034 — Unit mismatch** ✓
Every record must declare the same `x_record.unit` the chart declares. "20 minutes" never silently adds to "20 seconds".
*Fix:* align the units — in the records or the view.

## Authoring contracts and modules

**DDN-E010 — Optional module missing**
A geo view needs `ddn-geo.js`; iso/depth needs `ddn-iso.js`. The failure is *loud on purpose*: a visible placeholder plus this code, never a silent gap. (The CLI and the tool already include both.)
*Fix:* load the named bundle in your embed.

**DDN-E013 — Flow steps don't follow relations**
A `flow … { steps: @a -> @b -> @c; }` trace must hop along existing, visible relations in the declared direction.
*Fix:* add the missing relation or reorder the steps.

**DDN-E016 — records row width** 
A `records` row must have exactly as many values as `columns:` declares; the message names the row and expected/actual counts.
*Fix:* count commas in the named row.

**DDN-E017 — Preset conflict**
Two applied presets set the same property and nothing local settles it.
*Fix:* set the property locally (local always wins).

## Tool-surface codes (DDN-T1xx)

These come from the embedded tool's host API, not the language: `DDN-T101`–`T107` cover entry/view problems and contract misuse — the one you'll meet is **T107**: asking `getSource({ single: true })` on a *multi-file* workspace. Read `files` instead (see [Passing data in and out](Dev-Passing-data-in-and-out)).

## Warnings worth reading (not failures)

- **DDN-W015 addedRecordsNotVisible** — a refresh added records an explicitly bound view can't show. Bind them or switch to selector membership.
- **DDN-W103/W106** — unregistered `x_*` extensions / unknown properties preserved with warnings in `logical` validation mode (they're hard errors in `strict` mode: DDN103/DDN106).

## When the message itself confuses you

That's a bug report, not a character flaw: [open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues) with the code, the file, and what you expected. More diagnosis help: [Troubleshooting](Troubleshooting).

---

Applies to DDN 0.7.x.

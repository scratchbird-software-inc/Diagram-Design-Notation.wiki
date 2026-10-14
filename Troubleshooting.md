# Troubleshooting

**October 14 update:** the 0.8.0 alpha tools now manage DDN models/views,
DDNA companions and DDNN text documents together. See [Unified workspace](Guide-Unified-workspace)
for current section editing, save/reopen and session-state limits.


Calm, ordered checklists for the moments the tool and the diagram disagree with you. The coded errors themselves are decoded in [Ref-Error-messages](Ref-Error-messages); this page is about *situations*.

## The blank-stage checklist

The stage shows nothing (or the "open a file / pick an example" placeholder forever). Work top to bottom; stop when it's fixed.

1. **Look at the status bar** (bottom of the page). A red or coded message (`DDN0xx`, `DDN-PF0xx`, `DDN-PJ0xx`) means the source loaded but failed — the code and offset are your answer; jump to [Ref-Error-messages](Ref-Error-messages).
2. **Is this a multi-file example pasted as text?** Pasting delivers one file; its `import` lines then point at nothing. Use the `?src=` link (fetches the import closure) or open the folder/zip in the files drawer.
3. **Did a `?src=` link 404?** The path is *relative to the tool page* — it needs the `../` prefix for site examples (`?src=../examples/basics/05-flow.ddn`), and the site must be served over HTTP (see the `file://` section below).
4. **Is the view just… elsewhere?** You may be panned or zoomed off the drawing. Press **Fit**.
5. **Does the view select anything?** A `select:` of deleted elements, or a filter that emptied the chart, can draw a legitimately empty canvas. Open the source drawer and check the view's selection — and remember filter-to-empty is an error (`DDN-PJ012`), so an *empty* chart with no error usually means selection, not filtering.
6. **Confirm the tool itself is fine.** Files drawer → example catalogue → open anything. If the example renders, the tool is healthy and the issue is in your source or link.
7. **Spinner forever / render seems stuck?** Add `&worker=off` to the URL and reload (see the next section). If it now renders, the worker was the problem — please [report it](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).
8. **Geo or iso view showing a placeholder box?** That's not blank, that's `DDN-E010`: the optional module (`ddn-geo` / `ddn-iso`) isn't loaded in that host. The tool and CLI include both; custom embeds must load them.

## Error banners, decoded at a glance

The banner shows a code, a message, and often the file offset. The families tell you who is complaining:

| Prefix | Who's talking | Typical meaning |
| --- | --- | --- |
| `DDN0xx` | the language | syntax, references, view structure — your text |
| `DDN-PF0xx` | a diagram profile | wrong shapes for the diagram type (e.g. unnamed decision branches) |
| `DDN-PJ0xx` | a projection binding | data into views: bad refs, units, marks, empty results |
| `DDN-E0xx` | an authoring contract | records blocks, presets, motion, optional modules |
| `DDN-T1xx` | the tool surface | host-API misuse (entry/view/single-file problems) |
| `DDN-W0xx` | a warning | preserved oddities (unregistered `x_*` keys, refresh additions not shown) |

The message text is written to be acted on — read it twice before editing anything. And remember the tool's stance: **it would rather refuse than draw something wrong.** A refusal is a finding, not a failure.

## The `worker=off` fallback

Rendering normally runs in a background worker so the page stays smooth on big views. Every measurement the worker reports is verified against the main thread before the picture shows; any mismatch or worker failure permanently degrades the page to synchronous rendering — **never a wrong picture**. Adding `?worker=off` to the URL forces that synchronous path from the start (the status bar announces it). Use it to:

- confirm whether a hang or glitch involves the worker (renders fine with it off → the worker was involved),
- debug in exotic hosts (locked-down iframes, unusual CSP),
- take reliable screenshots/recordings (this wiki's own screenshots pin it).

The picture is identical either way; only *where* the maths runs changes.

## `file://` vs HTTP — the usual suspect

The tool is a single self-contained file and runs fully from `file://` in current Chrome and Firefox — pickers, drag-drop, paste, the bundled catalogue, all of it. What changes over `file://` is everything that crosses a boundary:

- **`?src=` deep links don't work** — they're fetches, and browsers refuse fetches from `file://` pages.
- **Cross-frame scripting doesn't work** — a host page on `file://` can't reach `iframe.contentWindow.DDNTool`, so host-controlled embeds and the in/out contract need HTTP too.

Any static server is enough (`python3 -m http.server`, `node tools/serve.js`). If a feature "does nothing" locally, check the address bar first: `file:///` vs `http://` answers most mysteries.

## Saving-related heartache

- **"I closed the tab and lost everything."** The tool keeps nothing by design — local processing also means local forgetting. Download from the files drawer before closing; the full lecture is in [Sharing and exporting](Guide-Sharing-and-exporting).
- **"My appearance changes vanished when I reloaded the file."** Appearance-drawer overrides are a temporary overlay until you save them through export-with-appearance or a host's `getSource({ includeAppearance: true })`. The drawer is for trying; saving is explicit.
- **"Undo didn't bring my file back."** Undo covers source-affecting actions in the session. A discarded edit or a closed tab is outside its reach — the files drawer's dirty guard warns before unload for exactly this reason.

## Still stuck?

[Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues) with: the code or symptom, the smallest source that shows it, your browser, and whether `?worker=off` changes anything. A files-drawer "example snapshot" (export drawer) captures your exact workspace state and makes bugs reproducible.

---

Updated for DDN 0.8.0 alpha; historical examples may declare earlier source dialects.

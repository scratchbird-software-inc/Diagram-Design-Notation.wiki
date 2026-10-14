# Passing data in and out — the host I/O contract

**October 14 update:** the 0.8.0 alpha tools now manage DDN models/views,
DDNA companions and DDNN text documents together. See [Unified workspace](Guide-Unified-workspace)
for current section editing, save/reopen and session-state limits.


The deal, in one sentence: **your app keeps DDN source as a variable, passes it in, gets told when it changes, and reads it back out.** Three methods, same behaviour in every mode, with the render worker on or off:

- `DDNTool.setSource(source, opts)` — **IN**
- `DDNTool.getSource(opts)` — **OUT**
- `DDNTool.onSourceChange(cb)` / `offSourceChange(cb)` — **NOTIFY**

## The contract in full

```html
<iframe id="tool" src="tools/index.html?toolbar=off&drawers=source:api"></iframe>
<script>
  const tool = document.getElementById('tool').contentWindow.DDNTool;
  // IN — a source string or a { "name.ddn": text } map; multi-file works.
  await tool.setSource(ddnText);                 // resolves after the render
  // NOTIFY — the "user edited something" signal.
  let latest = null;
  tool.onSourceChange(p => { latest = p; });     // { revision, files, entry, view }
  // OUT — current source of truth, straight back into a variable.
  const out = tool.getSource();                  // { files, entry, view, revision }
  const text = tool.getSource({ single: true }); // single-file flatten
</script>
```

**IN — `setSource(source, opts)`.** A single-file source string, or a `{ "name.ddn": text }` map for multi-file projects (`loadFiles` remains as the legacy alias). It replaces the workspace and returns a Promise that resolves *after the render* with `{ revision, entry, view }`. Failures reject with coded diagnostics: `LIVE010/011` for a malformed map, `DDN-T1xx` for entry/view problems, parser/builder codes for broken source. `opts.entry` / `opts.view` pick the initial view.

**NOTIFY — `onSourceChange(cb)`.** Fires after every source-affecting action — source-drawer apply, inspector edit, drag-pin, undo/redo, file operations, your own `setSource` — debounced to 200 ms, with `{ revision, files, entry, view }`. It also returns an unsubscribe function (or use `offSourceChange(cb)`).

**OUT — `getSource(opts)`.** Default: `{ files, entry, view, revision }`. `opts.single: true` flattens a single-file workspace to a plain string (and throws a coded `DDN-T107` if you ask for it on a multi-file workspace — check first or catch).

## The appearance round trip (and why it's guaranteed)

`getSource({ includeAppearance: true })` does something special: it writes the user's *current presentation* into the returned source before handing it over. Appearance-drawer overrides (palette, font, routing, layout, page, chrome) become the view-profile properties they came from; the CSS-overlay channels (per-kind colours, per-kind typography — which DDN source deliberately cannot express) are stored as the view's `x_tool_presentation` extension record, which any load re-applies.

Both writes go through the one canonical serializer (`DDNLive.authoring.setViewProfile`) — there is no second save path to drift. So the round trip is a promise, not a hope: feed the result back through `setSource` and you get **byte-identical SVG** with the overrides restored. It's tested headlessly in the repo's own suite.

## Session hand-off — two honest patterns

There is **no implicit "session ended" event**. An iframe can't know when *your* UI considers the session over, and `beforeunload` is not observable as data. So pick one of:

1. **Keep the latest notification.** Every `onSourceChange` payload already carries `{ revision, files }`. When your UI closes the embed, save the latest payload — or nothing, if `revision` never moved.
2. **Read on close.** When your UI tears the embed down, call `getSource({ includeAppearance: true })` (or plain `getSource()`) at that moment.

The notification stream plus an explicit final `getSource` *is* the whole contract. Simple, and it never lies to you.

## A complete, runnable round trip

Save next to the tool, serve over HTTP, and open. DDN goes from a textarea → the tool → user edits → back to the textarea, with a live revision counter:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>DDN host round trip</title>
<body style="font:15px system-ui">
<h1>Textarea &harr; tool round trip</h1>
<textarea id="buf" rows="12" style="width:100%;font:13px ui-monospace,monospace">ddn "0.5";
module "host.roundtrip";

data steps {
    object start "Kettle on" { kind: "flow.start"; }
    object steep "Steep the tea" { kind: "flow.process"; }
    object enjoy "Enjoy" { kind: "flow.end"; }
    relation r1 "boils" @start -> @steep { kind: "flow.next"; }
    relation r2 "ready" @steep -> @enjoy { kind: "flow.next"; }
}

view making_tea "Making tea" {
    data: [@steps];
    projection { kind: graph; profile: "flow.basic@1"; }
    publication { size: content; fit: none; overflow: error; }
}</textarea>
<p>
  <button id="load">Load into tool &darr;</button>
  <button id="read">Read edited source back &uarr;</button>
  <span id="status">revision: —</span>
</p>
<iframe id="tool" style="width:100%;height:480px;border:1px solid #ccc"
  src="tools/index.html?mode=edit"></iframe>
<script>
  const frame = document.getElementById('tool');
  const status = document.getElementById('status');

  frame.addEventListener('load', async () => {
    const tool = frame.contentWindow.DDNTool;

    // NOTIFY: keep the latest revision visible.
    tool.onSourceChange(p => { status.textContent = 'revision: ' + p.revision; });

    // IN: textarea -> tool.
    document.getElementById('load').onclick = async () => {
      const r = await tool.setSource(document.getElementById('buf').value);
      status.textContent = 'loaded; revision: ' + r.revision;
    };

    // OUT: tool -> textarea, appearance included.
    document.getElementById('read').onclick = () => {
      document.getElementById('buf').value =
        tool.getSource({ single: true, includeAppearance: true });
    };
  });
</script>
</body>
</html>
```

Try it: load, change `"Steep the tea"` in the tool's source drawer and Apply, drag a box with *Drag pins* on, tweak a colour in the appearance drawer — then read it all back. The textarea now holds source that re-renders exactly what you saw. The site's runnable twin of this page is [tool-host-roundtrip.html](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/tool-host-roundtrip.html).

## Notes and gotchas

- **Everything is async-safe.** `setSource` resolves after the render, so `await` it before reading state.
- **`revision` is your dirty flag.** No change, no bump.
- **Same in every mode.** Viewer-style (`diagram`/`view`) and designer-style (`explore`/`edit`/`design`) embeds share this contract identically — visual edits in design mode notify exactly like source-drawer edits.
- **Worker on or off changes nothing** about the contract; `?worker=off` only moves where the maths runs.

## Where next

- [Embedding the designer](Dev-Embedding-the-designer) — the same contract with click-to-draw gestures on top.
- [Embedding the viewer](Dev-Embedding-the-viewer) — chrome control (`toolbar`, `drawers`, modes).
- Canonical docs: `website/docs/developers/embedding.md` ("Passing DDN in and out") in the repo.

---

Updated for DDN 0.8.0 alpha; historical examples may declare earlier source dialects.

## Optional DDNN document loading

`DDNTool.setDocumentLoader(callback)` lets the embedding application supply DDNN
text at load time. The callback receives the workspace-relative path, references
and an abort signal; returned text is validated before installing the workspace.
This is a host interface, not a hosted service or viewport-paging mechanism.
See the [current API contract](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/docs/developers/tool.html).

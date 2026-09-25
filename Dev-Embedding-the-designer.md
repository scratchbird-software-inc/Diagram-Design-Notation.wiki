# Embedding the designer — let your users draw

The designer isn't a separate product. **It's the same tool in design mode** — the viewer with the editing gestures switched on. That one fact is what makes embedding it safe: everything in [Embedding the viewer](Dev-Embedding-the-viewer) (modes, drawers, toolbar) and [Passing data in and out](Dev-Passing-data-in-and-out) (setSource / getSource / onSourceChange) applies unchanged. This page is just the extra bits.

## What `?mode=design` adds

On top of `explore`, design mode gives you:

- **Source drawer open per preset** (like `edit`) and the **inspector** available;
- **drag-to-pin armed by default** (the toolbar toggle stays — users can turn it off);
- the **design bar** on the stage:
  - **Add element** — a searchable palette of every installed object kind, drawn with the real notation-plate glyphs. Pick a kind, click on the diagram: the element is created at that spot, pinned there, and left selected for renaming.
  - **Connect** — click a source element, click a target, pick a verb (and optional label): one relation is created. It stays armed for quick chains; Esc cancels.

Every creation is a normal **undoable source edit** through the same authoring engine as typed edits — so `onSourceChange` and `getSource` report visual edits exactly like source-drawer edits. There's one truth (the source) and your host already knows how to read it.

## The supported embed shape

`?mode=design&toolbar=off` plus host-driven I/O: no tool chrome, the creation gestures live on the stage, your page passes DDN in and out through the contract.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Embedded DDN designer</title>
<body style="font:15px system-ui">
<p>
  <button id="save">Get edited DDN</button>
  <span id="status">revision: —</span>
</p>
<iframe id="designer" style="width:100%;height:560px;border:1px solid #ccc"
  src="tools/index.html?mode=design&toolbar=off&drawers=source:api,appearance:api,files:none,export:none"></iframe>
<pre id="out" style="background:#f4f6f8;padding:12px;white-space:pre-wrap"></pre>
<script>
  const ddnText = `ddn "0.5";
module "embed.designer.demo";

data flow {
    object start "Start" { kind: "flow.start"; }
    object done "Done" { kind: "flow.end"; }
    relation r1 "go" @start -> @done { kind: "flow.next"; }
}

view sketch "Sketch" {
    data: [@flow];
    projection { kind: graph; profile: "flow.basic@1"; }
    publication { size: content; fit: none; overflow: error; }
}`;

  const frame = document.getElementById('designer');
  frame.addEventListener('load', async () => {
    const tool = frame.contentWindow.DDNTool;

    let latest = null;
    tool.onSourceChange(p => {
      latest = p;
      document.getElementById('status').textContent = 'revision: ' + p.revision;
    });

    await tool.setSource(ddnText);          // variable in → designer renders it

    document.getElementById('save').onclick = () => {
      // Read on close (pattern 2) — or just use `latest` (pattern 1).
      const edited = tool.getSource({ single: true, includeAppearance: true });
      document.getElementById('out').textContent = edited;
    };
  });
</script>
</body>
</html>
```

Serve over HTTP (cross-frame scripting needs it), open, and draw: add a process box between Start and Done, connect it, drag things around — then hit *Get edited DDN*. The `<pre>` fills with source that re-renders exactly what your user drew. Runnable cousin with a self-test harness: [designer-host.html](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/designer-host.html).

## Driving the gestures from code

Hosts and tests can run the same code paths as the on-stage clicks:

| Call | What it does |
| --- | --- |
| `DDNTool.startPlacement(kind)` / `startConnect()` | Arm a gesture (same as the design-bar buttons) |
| `DDNTool.placeElement(kind, x, y)` | The click-to-place drop, directly |
| `DDNTool.connectElements(fromId, toId, verb, label)` | The source→target→verb connect, directly |
| `DDNTool.cancelDesignGesture()` / `getDesignGesture()` | Cancel, or inspect the armed state |

Element ids for `connectElements` come from `tool.workspace.resolve(entry, view).elements`. This is how you build custom chrome (your own palette buttons, a wizard that pre-builds a diagram) while the tool keeps rendering and undo honest.

## Honest limitations

- **Graph projections only.** Add element and Connect disable with an explaining tooltip on data-bound projections (charts, timelines, sequence…) — the same rule drag-to-pin already follows. Source edits still work everywhere, so a host can always fall back to driving `setSource`.
- **Design mode is the only designer.** The old prototype is retired; its URLs redirect here. Don't build on anything but `?mode=design`.

## Where next

- [Passing data in and out](Dev-Passing-data-in-and-out) — the I/O contract this page leans on.
- [Designing visually](Guide-Designing-visually) — the user-facing tour of the same gestures.
- Canonical docs: `website/docs/developers/embedding.md` ("Embedding the designer") in the repo.

---

Applies to DDN 0.7.x.

# Dev quickstart — a live diagram in your page in 10 lines

This section is for people building web pages and apps. Still plain language, but now with real code — every block on these pages is a complete file you can save and run.

## What you're choosing between

Two ways to put DDN in a page:

1. **The runtime (libraries).** You load a JavaScript bundle, hand it DDN source as a string, get SVG back. Total control; you build the chrome.
2. **The tool (iframe).** You embed the whole ddn-designer/ddn-viewer tool and drive it through URL parameters and a small API (`DDNTool`). Less code, and your users get pan/zoom/drawers/export for free.

This page covers the runtime. The tool pages are [Embedding the viewer](Dev-Embedding-the-viewer), [Passing data in and out](Dev-Passing-data-in-and-out), and [Embedding the designer](Dev-Embedding-the-designer).

## Which bundle do you need?

The builds live under `/dist/` (on the website at `https://scratchbird-software-inc.github.io/Diagram-Design-Notation/dist/`, in the repo at `notation/dist/`):

| Bundle | What it is | Load it when… |
| --- | --- | --- |
| `ddn.global.min.js` | Everything in one classic script tag (except the optional geo module) | You want the fastest start, or `file://` must work |
| `ddn-core.mjs` | The core engine, ES module | You're bundling and want tree-shaking |
| `ddn-graph.mjs` | Graph projections (boxes-and-lines diagrams) | ESM builds that draw graphs |
| `ddn-projections.mjs` | Chart/data projections | Your views use `kind: chart` etc. |
| `ddn-quality.mjs` | Quality/statistical render path | Statistical charts, quality views |
| `ddn-geo.mjs` | Map projections | `kind: geo` views (kept optional on purpose) |
| `ddn-iso.mjs` | Isometric depth | Iso/3D-look views |

Rule of thumb: start with `ddn.global.min.js`. Slim down later by loading only core + the projections you actually use. A `kind: geo` view *without* `ddn-geo` doesn't fail silently — it renders an inline placeholder with a coded `DDN-E010` diagnostic, which is much easier to debug than a mysterious gap.

## Your first render (script tag, works from `file://`)

Save this as `quickstart.html` next to a copy of `ddn.global.min.js` and open it — no server needed:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>DDN quickstart</title>
<body>
<h1>My first embedded DDN diagram</h1>
<div id="out"></div>
<script src="ddn.global.min.js"></script>
<script>
  const sourceText = `ddn "0.5";
module "my.first.embed";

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
}`;

  const ws = DDNLive.createWorkspace({ "model.ddn": sourceText });
  const r = ws.renderSync({ entry: "model.ddn", view: "making_tea" });
  document.getElementById("out").innerHTML = r.svg;
</script>
</body>
</html>
```

That's the whole pattern, and it's worth understanding each line:

- `DDNLive.createWorkspace({ "model.ddn": sourceText })` — a **workspace** is your set of source files, as a name→text map. Multi-file projects just add more entries. Notice it takes *text*, not URLs — reading files from disk or fetching them is your job.
- `ws.renderSync({ entry, view })` — renders one view from one entry file. There's also `ws.render(...)`, which returns a Promise — but rendering is synchronous either way (it resolves on the same thread in the same tick; worker offload exists only inside the unified tool). Keep views reasonably sized so a synchronous render stays snappy.
- `r.svg` — the finished diagram as SVG text. Placing it with `innerHTML` is fine; the renderer writes presentation attributes, no scripts.

## The same thing as an ES module

Module imports need any static server (browsers refuse module loads from `file://`). From the repo root, `node tools/serve.js` works; so does `python3 -m http.server`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>DDN quickstart (ESM)</title>
<body>
<div id="out"></div>
<script type="module">
  import { createWorkspace } from "./dist/ddn-core.mjs";
  import "./dist/ddn-graph.mjs";   // registers graph projections

  const sourceText = `ddn "0.5";
module "my.first.esm";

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
}`;

  const ws = createWorkspace({ "model.ddn": sourceText });
  const r = ws.renderSync({ entry: "model.ddn", view: "making_tea" });
  document.getElementById("out").innerHTML = r.svg;
</script>
</body>
</html>
```

Chart views? Add `import "./dist/ddn-projections.mjs";`. That's the whole "which bundles" decision in practice — import what your views use.

## The web component: `DDNLive.mount`

For a self-updating diagram, `DDNLive.mount` upgrades a plain `<div>` into a live one (this lives only in the full `ddn.global.js` build — the modular splits are headless):

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>DDN mount</title>
<body>
<div id="d"></div>
<script src="ddn.global.min.js"></script>
<script>
  const sourceText = `ddn "0.5";
module "my.mount.demo";
data model {
    object client "Client application" { kind: application; }
    object service "Order service" { kind: application; }
    relation request "Submit order" @client -> @service { kind: flow; }
}
view overview "Mounted diagram" {
    data: [@model];
    publication { size: content; fit: none; }
}`;

  const ws = DDNLive.createWorkspace({ "model.ddn": sourceText });
  const diagram = DDNLive.mount(document.getElementById("d"), {
    workspace: ws, entry: "model.ddn", view: "overview"
  });

  diagram.ready.then(r => console.log("rendered in", r.milliseconds, "ms"));
  diagram.addEventListener("ddn-render", e => { /* fresh result in e.detail */ });
  diagram.addEventListener("ddn-error", e => console.error(e.detail.code, e.detail.message));

  // Later: diagram.setOptions({ theme: "dark" });   // presentation only
  //        diagram.exportSVG();                     // current SVG text
  //        diagram.destroy(); ws.destroy();         // cleanup
</script>
</body>
</html>
```

Why bother over plain `renderSync`? The component **re-renders itself** when the workspace changes (data refresh, edits), it reports errors as events with coded diagnostics, and `setOptions` gives you a presentation-override channel (theme, palette, font…) that never rewrites the source — the same idea as the appearance drawer.

## Good habits from day one

- **Errors are coded, read them.** `DDN071`, `DDN-PJ034`… the code plus the message tells you what and where. Log `e.code`, not just `e.message`.
- **One workspace per source set.** Views sharing files share a workspace and re-render together — cheap and correct.
- **Frameworks:** treat the diagram as an unmanaged leaf. Mount once in a ref/`onMount`, destroy in cleanup, and never let React/Vue/Svelte diff the SVG.
- **CSP:** the runtime needs no `eval` and loads nothing at runtime. `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:` works (the `unsafe-inline` style bit is only for `ddn.css` overrides or the viewer). Hosting the *tool* additionally needs `worker-src blob:` for its render worker.

## Where next

- [Embedding the viewer](Dev-Embedding-the-viewer) — the tool as a component.
- [Passing data in and out](Dev-Passing-data-in-and-out) — the host I/O contract.
- Runnable cousins of these snippets: the site's `examples/embed/` pages ([script-tag](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/script-tag-global.html), [ESM](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/esm-module.html), [projections-only](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/projections-only.html), [geo-optional](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/geo-optional.html), [data-refresh](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/data-refresh.html)).

---

Applies to DDN 0.7.x.

# Embedding the viewer — the tool as a component

Instead of wiring up the runtime yourself, you can embed the whole ScratchWeaver tool in an iframe and treat it like a component: pan, zoom, fit, drawers, and export come built in, and your page controls the chrome. The tool is a single self-contained HTML file, so any static host works.

Two families of controls:

- **URL parameters** — what the embed looks like when it loads.
- **`window.DDNTool`** — what your code can do to it afterwards (on a same-origin iframe, via `iframe.contentWindow.DDNTool`).

## The URL contract

`tools/index.html` takes these parameters:

| Parameter | Values | What it does |
| --- | --- | --- |
| `?mode=` | `diagram` · `view` · `explore` (default) · `edit` · `design` | Preset for toolbar, icons, and drawers. `diagram` hides the toolbar *and* forces every drawer to `none`. `design` turns the editing gestures on — see [Embedding the designer](Dev-Embedding-the-designer) |
| `?toolbar=off` | `off` only (anything else ignored) | Hides the icon toolbar **without** touching drawer availability — beats the mode preset |
| `?drawers=` | `name:state` pairs, comma-separated | Per-drawer state; highest precedence (over the preset and saved settings); malformed pairs ignored |
| `?src=` | a relative `.ddn` path | Deep link: fetches the source *and its whole import closure* relative to the tool page. Strictly relative — schemes, hosts, and absolute paths are rejected |
| `?entry=`, `?view=` | catalogue entry or path, view id | Boot from a bundled example or pick the opening view |
| `?worker=off` | `off` | Force synchronous rendering (debugging, exotic hosts). Same picture; the status bar announces the fallback |

**Drawer names:** `appearance`, `source`, `files`, `export`, `animation`.
**Drawer states:** `open`, `closed`, `none` (icon hidden; unavailable to everyone, including your code), `api` (icon hidden; users can't open it, **but your code can** via `DDNTool.setDrawer`).

The `api` state is the embed superpower. `mode=diagram` can't express "no chrome, but the host may open a drawer" — its preset forces drawers to `none`, locking you out too. `toolbar=off` plus `drawers=source:api` can.

## Smallest useful embed

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Bare diagram embed</title>
<body>
<iframe title="Library ER diagram" style="width:100%;height:560px;border:0"
  src="https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/37-crows-foot-erd.ddn&mode=diagram">
</iframe>
</body>
</html>
```

That's a complete page: a bare, pan-and-zoomable diagram with zero chrome. Swap `mode=diagram` for `mode=view` to give readers the zoom controls, or `mode=explore` for the full tool.

## Host-controlled chrome

Here the host page — not the user — decides when the source drawer opens. Complete, runnable page (serve it over HTTP; see the caveats below):

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Host-controlled tool embed</title>
<body>
<button onclick="document.getElementById('tool').contentWindow.DDNTool.setDrawer('source','open')">
  Edit source
</button>
<button onclick="document.getElementById('tool').contentWindow.DDNTool.setDrawer('source','closed')">
  Close source
</button>
<iframe id="tool" style="width:100%;height:560px;border:0"
  src="tools/index.html?toolbar=off&drawers=source:api,appearance:closed,files:none,export:closed">
</iframe>
</body>
</html>
```

What's happening: `toolbar=off` removes every tool icon; `source:api` keeps the source drawer fully functional but reachable only by your buttons; `files:none` removes the files drawer for everyone. This exact recipe ships as the site's runnable [tool-host-control example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/tool-host-control.html).

## The `DDNTool` surface (chrome half)

| Call | What it does |
| --- | --- |
| `DDNTool.setDrawer(name, state)` | Open/close/reconfigure a drawer. Opening a `none` drawer throws `drawer "<name>" is none — unavailable; set it to closed or api before opening` — reconfigure it first |
| `DDNTool.setToolbar(visible)` | Show/hide the icon toolbar at runtime (boolean) |
| `DDNTool.getDrawerConfig()` | Snapshot of `{ mode, toolbar, icons, drawers }` |
| `DDNTool.setFit(...)` | Drive the fit controls |
| `DDNTool.setSource / getSource / onSourceChange` | The data half — next page: [Passing data in and out](Dev-Passing-data-in-and-out) |

## Caveats that will bite you exactly once

- **Cross-frame scripting needs HTTP.** `iframe.contentWindow.DDNTool` and `?src=` deep links don't work from `file://` pages. Any static server is enough (`node tools/serve.js`, `python3 -m http.server`). The *tool itself* runs fine from `file://` — it's your host page that needs the server.
- **Same origin for scripting.** `contentWindow` access needs the iframe on your origin — host the tool file next to your page.
- **CSP:** a page hosting the tool needs `worker-src blob:` (the render worker is built from a Blob URL). Pages embedding only the runtime don't.

## Choosing between the runtime and the iframe

- Need your own chrome, tight framework integration, or server-side rendering? Use the runtime — [Dev quickstart](Dev-Quickstart).
- Need a full viewer (or editor) with working export, undo, and accessibility in an afternoon? Embed the tool. It's the same renderer either way — the pictures are identical.

## Where next

- [Passing data in and out](Dev-Passing-data-in-and-out) — `setSource` / `getSource` / `onSourceChange`.
- [Embedding the designer](Dev-Embedding-the-designer) — let your users edit, get DDN back.
- Official docs this page mirrors: `website/docs/developers/embedding.md` and `tool.md` in the repo.

---

Applies to DDN 0.7.x.

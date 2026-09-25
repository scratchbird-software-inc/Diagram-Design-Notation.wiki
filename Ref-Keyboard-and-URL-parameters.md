# Reference — tool URL parameters and stage controls

Everything you can put in the tool's URL, and how to drive the stage with mouse and keyboard. The user-friendly tour with pictures is [Using the tool](Guide-Using-the-tool); this page is the lookup table.

Base URL: `https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html`

## URL parameters

| Parameter | Values | What it does |
| --- | --- | --- |
| `?mode=` | `diagram` · `view` · `explore` (default) · `edit` · `design` | The tool's personality. `diagram`: bare stage, toolbar hidden, every drawer `none`. `view`: stage + zoom/fit only. `explore`: full toolbar, all drawers closed. `edit`: like explore, source drawer open. `design`: explore plus click-to-draw (see [Designing visually](Guide-Designing-visually)) |
| `?toolbar=off` | `off` only; anything else ignored | Hides the icon toolbar **without** changing drawer availability. Beats the mode preset — this is how embeds get "no chrome, but the host can still open drawers" |
| `?drawers=` | `name:state` pairs, comma-separated | Per-drawer state. Highest precedence (over the mode preset and your saved settings). Malformed pairs are ignored |
| `?src=` | a **relative** `.ddn` path | Deep link: fetches the file *and its whole import closure* relative to the tool page (`?src=../examples/basics/05-flow.ddn`). Strictly relative — schemes, hosts and absolute paths are rejected inline. Needs HTTP (it's a fetch) |
| `?entry=` | a bundled-catalogue entry or relative path | Boots from a bundled example, or fetches the path like `src` |
| `?view=` | a view id | Opens that view of the loaded entry |
| `?worker=off` | `off` | Forces synchronous rendering on the main thread. Same picture, documented fallback — the status bar announces it. For debugging and exotic hosts |

Drawer **names**: `appearance` · `source` · `files` · `export` · `animation`.
Drawer **states**: `open` · `closed` · `none` (icon hidden; unavailable to everyone, host code included) · `api` (icon hidden; users can't open it, but host code can via `DDNTool.setDrawer`).

Precedence, weakest to strongest: mode preset → your saved settings (the gear popup, `localStorage`) → the `?drawers=` URL parameter. The URL updates itself (`history.replaceState`) as you switch examples and views, so the address bar is always a shareable link.

Handy combos:

```
?src=../examples/basics/05-flow.ddn&mode=explore          # the classic try-it link
?mode=diagram                                             # bare picture for an iframe
?toolbar=off&drawers=source:api                           # host-controlled embed
?src=../examples/basics/70-motion-relations.ddn&drawers=animation:open
```

## Driving the stage

| Action | How |
| --- | --- |
| Pan | Drag the background |
| Zoom (centred on pointer) | Mouse wheel / trackpad scroll, or the toolbar slider and +/− buttons |
| Fit whole diagram | **Fit** button |
| Fit width / height | **Fit W** / **Fit H** |
| Real pixels | **100%** button |
| Select an element | Click it (the inspector, in the source drawer, shows details and edits) |
| Drag to pin | Tick **Drag pins**, then drag elements (writes position into the source) |
| Open a drawer | Its toolbar icon (files, appearance, source, export), or the play/animation icon on animated diagrams |
| Close a drawer | Its icon again, or the × in the drawer's corner |
| Cancel an armed gesture (design mode) | **Esc** |

Zoom never changes the diagram or exports — it's your window, not the picture. Fit is the "I'm lost" button; it always brings the whole drawing back.

## Developer angles

Everything above also has a programmatic twin on `window.DDNTool` (`setDrawer`, `setToolbar`, `getDrawerConfig`, `setFit`, `setSource`/`getSource`/`onSourceChange`, design gestures) — see [Embedding the viewer](Dev-Embedding-the-viewer) and the canonical [tool docs](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/docs/developers/tool.html).

## Where next

- [Using the tool](Guide-Using-the-tool) — the walkthrough with screenshots.
- [Troubleshooting](Troubleshooting) — when a parameter "does nothing" (usually `file://` vs HTTP).

---

Applies to DDN 0.7.x.

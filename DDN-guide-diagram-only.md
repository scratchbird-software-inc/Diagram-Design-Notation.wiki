Guide

# Just the picture, please.

Sometimes you want people to see the finished diagram and nothing else: no buttons, no panels, no source text. Here are three ways to do it.

## 1. A link

Open the viewer with `display=diagram` in its address. Add `view=` to pick the view.

```
tools/index.html?mode=view&display=diagram&example=examples/basics/37-crows-foot-erd.ddn&view=erd
```

[Try it](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=view&display=diagram&example=examples/basics/37-crows-foot-erd.ddn&view=erd)

The diagram still fits the window, and people can still zoom with the mouse wheel or the keyboard (+, -, 0). Screen readers still read it.

## 2. Inside a web page

Put the same address in an `iframe`. Keep the DDN website folder (or the downloaded tools) next to your page.

```
<iframe src="tools/index.html?mode=view&display=diagram&example=my-diagram.ddn" title="Order process" style="width:100%;height:480px;border:0"></iframe>
```

## 3. In your own code

Developers can create the viewer with `controls: 'host'`. It shows the diagram with no toolbar or navigator, and your page adds any buttons it needs.

```
const viewer = createViewer(element, { runtime, controls: 'host' });
await viewer.open(sources);
```

More in [Embedding](DDN-docs-embedding) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/diagram-only.html). Current contract: `ddn-next-1`, utility API 1.0.

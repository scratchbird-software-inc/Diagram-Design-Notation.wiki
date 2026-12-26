Guide

# Put a diagram on your page.

Three small recipes: show a diagram, check a file, and convert a file. Each one is short and has been run.

## 1. Show a diagram on a web page

Download [the offline ZIP](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-modular.zip)  and unzip it next to your page, so a folder called `ddn-modular` sits beside it. Then paste this into your page.

```
<div id="d" style="height:480px"></div>
<script src="ddn-modular/ddn-loader.js"></script>
<script>
DDN_LOADER.loadEntry('api:viewer').then(async DDN => {
  const runtime = DDN.createRuntime(DDN.createBrowserRuntimeOptions());
  const viewer = DDN.createViewer(document.getElementById('d'), { runtime });
  await viewer.open(DDN.createSourceSet('erd Sales\n    Customer\n    Order\n    connect Customer to Order\n'));
}).catch(error => console.error(error));
</script>
```

What it does: the loader script fetches the viewer part. `createRuntime` makes the engine that reads DDN. `createViewer` puts a viewer in your box. `createSourceSet` turns your text into the form the viewer reads, and `open` draws it. Keep the whole `ddn-modular` folder together. It loads its other parts when a diagram needs them. It works from a file on your disk and from a web server.

More options are in [Modular DDN](DDN-docs-modular)  and [Show only the finished diagram](DDN-guide-diagram-only) .

## 2. Check a file from Node

You need Node 18 or newer and a copy of this project (the checker reads the `website/modules` folder).

```
import { verifyText } from './website/download/ddn-verifier.js';

const report = await verifyText('erd Sales\n    Customer\n');
console.log(report.outcome);
for (const d of report.diagnostics) console.log(d.severity, d.code, d.message);
```

The outcome is `valid` when the text is good. When it is not, each message says what is wrong and often what you may have meant. Do not treat a quiet run as a pass: read the outcome.

## 3. Convert a file

Get [ddn-convert.mjs](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-convert.mjs) . It needs Node 18 or newer and nothing else.

```
node ddn-convert.mjs diagram.mmd > diagram.ddn
```

The format comes from the file ending (`.mmd`, `.gv`, `.puml`, `.dsl`, `.bpmn`, `.graphml`, `.drawio`). You can also name it: `node ddn-convert.mjs dot graph.gv`. Notes about anything that was approximated go to the screen, not into your file. The exit code is 0 when it converted, 1 when nothing converted, 2 for wrong use and 3 when a file could not be read or written. `--help` lists every option. See [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

## Examples to copy

The project has a folder of small runnable examples: [examples/embed](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/tree/main/examples/embed) .

## Licence

The notation is free for anyone to use (PostgreSQL License). These tools are GPL-2.0-or-later: you may embed them; changes to the tools must be shared. This is not legal advice. See [Licence](DDN-license) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/embed.html). Current contract: `ddn-next-1`, utility API 1.0.

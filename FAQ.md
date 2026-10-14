# FAQ — questions people actually asked

**October 14 update:** the 0.8.0 alpha tools now manage DDN models/views,
DDNA companions and DDNN text documents together. See [Unified workspace](Guide-Unified-workspace)
for current section editing, save/reopen and session-state limits.


Collected from real usage. If your question isn't here, [open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues) — the best entries in this list started as somebody's confusion.

## Diagrams and drawing

**A legend appeared on my diagram and I didn't ask for one. How do I remove it?**
Chrome is on by default: graph views show the "relationship key" legend whenever it has something to say. Control it on the view: `legend: off;` (and `title:` / `footer:` for the other furniture) — or in the appearance drawer's Chrome group. Note the one rule: a *numbered* legend (`mode: numbers`) requires a visible legend (`DDN047`), because numbers in the drawing need their key. Details: [Layout and appearance](Guide-Layout-and-appearance#chrome-legend-title-footer).

**The tool refused my tiny font and mentioned DDN071. Why is it bossy about text size?**
Because a diagram nobody can read is a diagram that doesn't exist. If the smallest final text would drop below the readability minimum (about 8 pt by default), you get `DDN071` — and the message does the math for you: it names the implied minimum and whether a bigger base font can still save the layout or whether the page itself is the constraint. The fix is usually a bigger page or `size: content`. See [Ref-Error-messages](Ref-Error-messages).

**My diagram looks slightly different in Chrome and Firefox. Which is right?**
Both — text is the wobbly part. The renderer measures every string with canvas font metrics, and browsers' measurements differ by a pixel here and there, so boxes sized to fit text can differ slightly. The tool's render worker verifies its measurements against the main thread's before showing you anything (a mismatch falls back to safe synchronous rendering rather than a wrong picture). Layout *meaning* — structure, routing, connections — is identical across browsers; only text fitting wiggles. Export on the browser your audience uses if pixel-perfect matters.

## Files and examples

**Why do some example files (like `shared.ddn`) have no "open in tool" link on the examples index?**
Because they're *library* files — they exist to be imported by other examples and declare no views of their own. Opening them would show an empty stage. Open an example that imports them instead; their contents come along automatically (the tool fetches the whole import closure). More on this pattern: [Reuse](Guide-Reuse).

**I pasted a multi-file example's main file into the tool and it broke. Why?**
Multi-file projects need their imports. Pasting gives the tool one file with no neighbours. Use the `?src=` deep link instead (it fetches the whole import closure), or open the folder / workspace zip in the files drawer. Single-file pasting works great — it's the multi-file shape that needs the link. See [Troubleshooting](Troubleshooting).

## Exporting and sharing

**My exported SVG animates when I open it directly, but the copy in the wiki/README doesn't move. What happened?**
The animation is SMIL inside the SVG, and it plays only when the host lets it: shown as a document or a plain `<img>` in a SMIL-capable browser, it moves; many CMSs, doc tools, and image pipelines rasterize or sanitize SVGs and quietly drop the motion. Nothing is wrong with your file. Options: link the [live tool version](Guide-Sharing-and-exporting) next to the image, or export a static copy (untick **Include animation**) where motion can't survive. Print never plays SMIL — always export static for print.

**Can I use diagrams from the gallery in my own docs?**
The gallery plates are stable URLs and this wiki hotlinks them everywhere. For your *own* diagrams, prefer exporting the SVG and committing it next to your doc — links outlive renames that way. Either way, the licence is [GPL-2.0-or-later](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/blob/main/LICENSE).

## Automation and stored code

**Does the open tool support DDNA?**
Yes: companion editing, supported bounded generation and trace replay. Full
DMN/FEEL, EM-5 engines and EM-6 remain unimplemented; see [DDNA overview](DDNA-Overview).

**Can a note contain procedure source, and will it execute?**
It can store code inline or in a DDNN document. It never executes here. Database
operations belong to a separate application. Save the workspace ZIP to retain sidecars.

## The tool itself

**Does my diagram text leave my computer?**
No. The tool is one self-contained page; all parsing, layout, and rendering happen in your browser. The status bar says so: "all processing is local to this page". (A `?src=` link fetches that file, obviously — but your pasted/edited text goes nowhere.)

**The stage is blank and I don't know why.**
Work the [blank-stage checklist](Troubleshooting#the-blank-stage-checklist) — nine times out of ten it's a broken source (check the status bar for a coded error) or a multi-file example pasted without its imports.

**Where did the old viewer/studio/designer pages go?**
They're one tool now. The retired pages redirect to the unified tool, preserving their parameters; "the designer" is the same page in [design mode](Guide-Designing-visually) (`?mode=design`). One page, five modes — see [Using the tool](Guide-Using-the-tool).

---

Updated for DDN 0.8.0 alpha; historical examples may declare earlier source dialects.

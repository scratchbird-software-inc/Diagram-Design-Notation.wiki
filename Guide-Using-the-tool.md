# Using the current diagram tool

Updated October 14, 2026 for 0.8.0 alpha. [Open design mode](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design).
The viewer and designer share one page; design mode adds editing controls.

## Start with Workspace

The folder icon opens **Workspace**. Logical navigation exposes Models, Views,
Shared settings, Text documents and Automation; Files shows the underlying files.
Open sections and views as tabs, and use the scope strip to see what an edit affects.
The full [workspace walkthrough](Guide-Unified-workspace) covers shared data,
per-view settings, DDNN notes, DDNA rules and complete save/reopen.

## Drawing and inspection

Use the Creator palette to choose a kind and place an element. Palette icons
preview diagram shapes, including Chen shapes. Select an element to inspect its
properties, fields, sizing and presentation. The Select/Pin popup changes only
how other elements react to a drag: Select allows rearrangement; Pin keeps the
other elements fixed while relation paths adjust. Context-menu actions work in
both modes. Right-click a selected source, choose **Link to**, choose an existing
or new target, then the relation type. **Tidy** requests a fresh layout.

Fit, Fit W, Fit H, 100% and zoom controls change your viewport. View tabs retain
their own viewport and selection. Appearance controls adjust presentation; shared
settings and explicit view overrides let you author reusable settings.

## Editing, recovery and output

Source provides direct text editing and preview/apply. Rejected section edits
retain their drafts and accepted workspace; error dialogs describe failures and
close with OK. Undo/redo applies to accepted source edits. Problems and Changes
help review the project. Stale drafts cannot overwrite newer accepted revisions.

Save/Save As stores accepted sources and loaded companions in a workspace ZIP.
Apply or discard drafts first; drafts and undo history are session-only. Export
provides diagram images and supported publication output. Save the workspace as
well as any SVG/PNG you intend to share.

For embedding, URL parameters and detailed controls, see the
[current tool/API reference](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/docs/developers/tool.html).
The older screenshots used elsewhere in the wiki depict 0.7-era controls and
should not be used as the current toolbar map.

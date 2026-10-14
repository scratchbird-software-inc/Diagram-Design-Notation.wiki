# Designing visually

Updated October 14, 2026 for 0.8.0 alpha. [Open the designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design).

1. Open **Workspace** and choose the model/view you want to edit. Choose a creation
   destination before adding shared definitions.
2. Use the Creator kind palette to place elements. Choose the visible name/type,
   table and notes sections through their presentation controls.
3. Select a source, right-click **Link to**, choose the target, then the relation
   type. Repeat from the same source to add more connections.
4. Use **Select** when a drag should let the diagram rearrange, or **Pin** to keep
   all other elements in position while relation paths adjust. Both modes retain
   the same selection and context-menu actions. **Tidy** requests a fresh layout.
5. Use Cut, Copy, Paste, Delete, Bold, Italic, StrikeThrough and Underline as needed.
   The Inspector exposes fields, columns, sizing and other supported properties.
6. Review accepted changes with Undo/Redo and save the workspace ZIP.

Graph appearances share model identity: renaming a definition updates its consumers,
while an appearance can have its own location and presentation. Other projections
use their specialized sheets; not every graph gesture is supported by every family.
Timeline editing preserves ISO input and has explicit calendar/timezone settings.

An invalid action reports its reason and retains accepted work. Section drafts
remain available for correction. Large edits can pause while all views validate;
advanced properties may require JSON/Source controls.

See [Using the tool](Guide-Using-the-tool) and [Unified workspace](Guide-Unified-workspace)
for multi-view editing, DDNN documents, DDNA rules and save/reopen limitations.

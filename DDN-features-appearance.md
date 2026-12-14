Standards and presets

# One compact set of appearance tools.

Choose a texture, font or colour in compact, movable forms with sliders. Reuse appearance settings across workareas, views and elements.

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/standards.ddn)

## Try the interface looks

A host page chooses the tools’ look with the `theme` URL parameter. Diagram backgrounds and typography stay in the document and retain their own appearance when exported.

[Light designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=design&theme=light) [Dark designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=design&theme=dark) [Midnight designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=design&theme=midnight) [Warm designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fstandards.ddn&view=Textures&mode=design&theme=warm)

Select a note, then choose **Appearance & presets**. Use Background, Font or Presets; drag the form title to move it. Sliders and precise number fields stay in sync. Apply commits one undoable source edit. Cancel keeps the original. **Interface** and **UI colours** customise the tools separately.

## Local textures and fonts

## Floating forms, complete controls

### [Backgrounds](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design&example=examples/appearance/standards.ddn&view=Textures)

Paper, linen, grid and dots; tint, scale, opacity and a repeatable seed. Workarea and element backgrounds have independent settings.

### [Local font suite](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-fonts.js)

Inter, Source Serif 4, JetBrains Mono and Caveat. The optional page resource pack keeps fonts off the network.

### [Colour and stationery](DDN-features-paper)

A compact hex/RGB/alpha picker with swatches and Apply/Cancel, shared by appearance and paper settings.

## User and company presets

Save a user preset in this browser, export it as JSON, or import a company pack. Imported company entries are read-only in the library; copy one into a new user preset to customise it. Applying a preset writes the chosen settings into the selected source scope. The existing file > CSS > standard hierarchy stays unchanged.

[Download example company presets](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/company-presets.json)

Central company publishing, identity, permissions and mandatory brand policy belong to Weaver services. These standalone utilities consume portable packs without requiring those services.

## Keep the resources with the page

The standard font pack uses seven variable WOFF2 faces across four families. Keep `ddn-fonts.js` and its `fonts/` directory beside the downloaded viewer/designer HTML; obtain both from the modular ZIP. Only the family/style faces in use load. The core retains system fallbacks when the optional pack is absent. Custom WOFF2, WOFF, TTF and OTF files can be loaded locally and exported/imported as a font resource pack. SVG and PNG snapshots embed used local fonts and procedural textures.

[Font licences](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-fonts-LICENSES.txt)  · [Pinned font provenance](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-fonts-manifest.json)

## Symbols, images and unboxed notes

Use an SVG or image as the element itself. In the designer, select the item and choose **Symbol & label**. Place its name at any of the eight outside positions, inside, or hide it. Connections attach to the image body independently of its caption. Text presentation provides transparent, unboxed annotations.

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fsymbols.ddn&view=LabelPositions&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fsymbols.ddn&view=LabelPositions&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fsymbols.ddn&view=LabelPositions&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/symbols.ddn)

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fsymbols.ddn&view=ImageSymbols&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fsymbols.ddn&view=ImageSymbols&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fappearance%2Fsymbols.ddn&view=ImageSymbols&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/appearance/symbols.ddn)

The electrical symbol example uses terminal attachment points and hidden redundant captions. It illustrates symbol presentation; it does not perform circuit simulation.

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F105-electrical-symbols.ddn&view=sch&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F105-electrical-symbols.ddn&view=sch&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F105-electrical-symbols.ddn&view=sch&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/105-electrical-symbols.ddn)

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/features/appearance.html). Current contract: `ddn-next-1`, utility API 1.0.

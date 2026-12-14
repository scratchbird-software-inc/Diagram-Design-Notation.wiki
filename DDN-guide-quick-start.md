Quick start

# Create a diagram in a few lines.

Use spaces to indent, one declaration per line, and leave ordinary settings at their defaults.

## Start visually

On the empty designer, choose **New document…** and name the workarea. Choose **Create Standalone View** for one view whose workarea follows its size, or **Create WorkArea** for a surface holding multiple views and documents. Workarea setup lists its views and dashboards: name each view and choose its diagram type, add dashboards that show chosen views in a grid, optionally add data sources in a grid whose first row holds the column names, pick the view to open first, and choose **Create**. For a standalone view, select a diagram-method preview and one of its diagram-type previews, enter a view name and choose **Create view**. Views follow their contents; a fixed TV-dashboard size is a view property (`surface.preset`). Use **All diagram methods** to go back, or search the types within a method. The view inherits the selected type’s defaults and opens the matching element palette, or data and projection controls for charts and tables. To replace an existing document, choose **File → New diagram…**. New confirms unsaved work, then clears the current source, workarea and undo history; download any work you want to keep first. Use **Add element** to open the palette, choose a type and click on the canvas. Double-click an element to rename it; **Properties** opens its inspector. **File → Open a sample…** provides starter diagrams. Cancelling creation leaves an empty document. Standalone mode is saved in the DDN source; it hides workarea navigation and the commands for adding another view. Adding a view also starts with layout selection. Changing the diagram type of an existing empty view preserves its layout. Dashboard sizes remain fixed as content changes; content scales to fit, and fonts, colours and backgrounds remain customisable.

## Adjust the diagram live

Choose sample buttons for textures, fonts, paper, shadows and symbols. Sliders and exact values update the diagram immediately. **Close** keeps valid changes; **Revert changes** restores the settings session, and **Undo** reverses it after closing. Invalid values leave the last valid diagram visible. Font sizes in Appearance are shown in points.

The element palette previews the actual symbols for the selected diagram type and groups available items with tabs on the left. Close a drawer to free canvas space, reopen it from its tab, or use **Float** to move its controls over the page. Use **Dock** to return it. Drag the lower-right grip to resize a floating panel or form. Selected editable elements also show a lower-right resize grip; release to keep the new size, or press Escape during the drag to cancel.

## Place and arrange elements

Drag an element type from the palette onto the view, or click the type then its position. New elements stay where placed until connected, then join the diagram’s automatic layout. Moving an already connected element fixes its position. Choose **Reflow** to release fixed positions and custom route waypoints in the active view and arrange it using its diagram type and relationships. Undo restores the previous layout.

The corner status dot is amber for Draft, blue for In progress, purple for In review, and green for Accepted. Hover over or keyboard-focus the dot for an explanation. Select the element and choose **More → Status** to change its status.

## Relation labels and legends

Right-click a relation to toggle **Label visible**, **Number instead of text** and **Include in legend**. Each setting updates immediately and affects this appearance only. A hidden label can still appear in the legend. Undo restores each change; saving keeps these settings in the DDN source. Internal mind-map links stay unlabelled and out of the legend.

## 1. Name the view and its entities

```
erd Sales
    Customer
    Order
    connect Customer to Order
```

`erd Sales` creates a native DDN ERD view. The two indented names create entities. The connection uses the profile’s default relationship. There is no requirement to invent fields or keys before the ideas are ready.

[Open the designer and start a document](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?mode=design)

## 2. Choose a connection type when you need one

```
erd Sales
    Customer
    Order
    connect Customer to Order as assoc : places
```

`as` selects a relation role; the colon introduces its displayed label. The selected profile determines which relations and endpoint roles are legal.

## 3. Add fields gradually

```
erd Sales as field:lt.type:ct.domain:lt.key:ct
    Customer
        Id.int..primary key
        Name.varchar(25)
    Order
    connect Customer to Order
```

Dots separate cells. Two dots leave an empty cell, and missing trailing cells remain empty. Each physical line is one row; long cell text wraps on screen. A field’s name does not need a datatype until the design is ready for it.

## 4. Try a different type of view

### A mind map

```
mindmap Launch
    Research
        Interviews
    Delivery
        Release notes
```

### A small chart

```
bar SalesTotals
    North 120
    South 95
```

Mind-map nesting creates branches because that recipe defines it. Ordinary indentation in other profiles does not invent relationships.

## 5. Add only the settings you want to change

```
erd Sales
    Customer
    with
        look handdrawn
        font serif
```

File settings override eligible CSS presentation settings. CSS overrides the selected version’s standard defaults. Semantic facts and status are explicit data; they are not supplied by a theme.

## 6. Review the source and the result

- Open an example from the gallery in the viewer and inspect the source.

- Open its designer, make a small change and apply it.

- Check the diagnostics in the verifier. Draft content may be incomplete; review requires complete, passing content.

- Download the edited source and a supported rendered snapshot.

[Continue with the language reference](DDN-guide-language)  · [Choose a field-guide lesson](DDN-guide)

## 7. Add your own icons and fonts

Free icons and fonts are easy to find. [Free icons and fonts](DDN-guide-free-fonts-and-icons)  lists good places to look and shows how to use them.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/quick-start.html). Current contract: `ddn-next-1`, utility API 1.0.

Guide

# Free icons and fonts.

Other websites give away icons and fonts. This page lists some, and shows how to use them in a DDN diagram.

## Before you start

- **Check the licence.** Every icon and font has its own terms. Read them on the site you download from. DDN does not check them for you.

- **DDN never goes online to fetch a picture or a font.** You download the file first and keep it next to your diagram. That keeps your diagram working without the internet and stops it changing on its own.

## Where to find icons

- [Iconify (icones.js.org)](https://icones.js.org/) : Search many icon sets at once and download the one you want as an SVG file.

- [Tabler Icons](https://tabler.io/icons) : Thousands of simple line icons, free to download as SVG.

- [Lucide](https://lucide.dev/icons/) : A tidy set of line icons.

- [Material Design Icons](https://pictogrammers.com/library/mdi/) : A very large set of icons for almost everything.

- [Bootstrap Icons](https://icons.getbootstrap.com/) : Plain, clear icons for everyday things.

- [Font Awesome](https://fontawesome.com/icons) : A well-known set. Some icons are free and some are paid, so look at each one.

- [Simple Icons](https://simpleicons.org/) : Logos of well-known companies and products, as single-colour SVG.

- [SVG Repo](https://www.svgrepo.com/) : A big collection of SVG pictures from many sources. The terms differ from one picture to the next.

## Where to find fonts

- [Google Fonts](https://fonts.google.com/) : Hundreds of free fonts. Use Download family to get the font files.

- [Fontsource](https://fontsource.org/) : Open-source fonts, each with its licence shown, ready to download.

## Use an icon in a diagram

- Download the icon as an **SVG** file.

- Save it in the same folder as your `.ddn` file, for example `truck.svg`.

- Add it to your file and give it to an element:

```
asset Truck as resource from "truck.svg"
    with
        media_type "image/svg+xml"
        intrinsic_size.width 24
        intrinsic_size.height 24

element Delivery as object
    with
        title "Delivery"
        symbol.image Truck
```

The two sizes are the icon's own width and height. You can find them in the first line of the SVG file, in `width` and `height` (or the last two numbers of `viewBox`). When you share your diagram, share the SVG file with it.

## Use a font in a diagram

- Download the font. Files ending in `.woff2`, `.woff`, `.ttf` or `.otf` work.

- Open your diagram in the [designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html) . Choose **Load local font** and pick the file. The font stays on your computer; nothing is uploaded.

- Set the font by its family name, for example `style.font "Source Serif 4"`, on the whole diagram or on single elements.

A font name in a DDN file does not carry the font. Anyone opening your file needs the same font loaded, or you can export your diagram as SVG or PNG, which keeps the font inside the picture.

## Put DDN on your own website

If you use DDN inside a web page you build, load the font file with the same call the designer uses, `loadFontFile`, or install a saved pack with `installFontResources`, before the diagram is drawn. The [embedding guide](DDN-docs-embedding)  has the details. Serve the SVG icons from your own site, next to the diagram.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/free-fonts-and-icons.html). Current contract: `ddn-next-1`, utility API 1.0.

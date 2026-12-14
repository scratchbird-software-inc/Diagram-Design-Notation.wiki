[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from draw.io? Welcome.

draw.io (diagrams.net) is the free diagram editor many of us started with. DDN reads its files, keeps your layout, and checks the result.

## Convert a file

The converters are a tool of their own: use the [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)  page (choose **draw.io**), or the command line: `node ddn-convert.mjs drawio diagram.drawio > diagram.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error; `--diagram 2` or `--diagram "Page name"` picks another page of the file). Compressed and plain files both work. The report lists everything that was approximated or left out, with its line.

## What a draw.io file becomes

- **A page** becomes a general DDN diagram (`ddn@1`): every shape is a box with its label, every connector a connection with its label. A connector with an arrowhead becomes a dependency arrow (source depends on target), one with arrowheads at both ends two arrows, and one with none a plain *associated* line, because a draw.io connector carries no meaning beyond what you drew.

- **Containers and swimlanes** become groups, nested as in the file, with their bounds.

- **Custom properties** (the extra attributes you add with Edit Data) become a small table on the box; on a connector they go into its description.

- **Your layout is kept.** Each shape's place and size is written as pinned, so DDN draws it where you put it. A box that is smaller than DDN's box needs for a label is enlarged around the same centre, so in a tightly packed diagram neighbours can touch or overlap; the report says when it happened.

- **Tables** stay tables: a draw.io table becomes one box showing a real table (its title, a header row where the table has one, and a row for each record), so an entity diagram built from draw.io tables arrives as entities with their rows. A connector that ends at one row ends at the table, and the report says so.

## What is left out

- **Not carried:** colours, fonts, line styles, rotation, shadows, the shape library a shape came from (every shape is drawn as a plain box), pictures (never decoded or written), the bends of each connector, links and tooltips. The report says so, once for each kind of thing.

- **Not drawn:** a connector that ends at a container (DDN cannot connect to a group), a connector with a loose end, and one that loops back to its own shape. Each is named in the report. Hidden shapes and layers are skipped.

- **One page at a time:** the other pages of the file are listed in the report.

- **Never fetched:** a DOCTYPE or an outside file in the XML is ignored, never loaded, and a compressed page that expands to an enormous size is refused.

## A small diagram

draw.io

```
<mxfile><diagram id="p1" name="Overview"><mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0"><root><mxCell id="0"/><mxCell id="1" parent="0"/>
<mxCell id="a1" value="Browser" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;" vertex="1" parent="1"><mxGeometry x="40" y="60" width="120" height="60" as="geometry"/></mxCell>
<mxCell id="a2" value="Web&amp;nbsp;server&lt;br&gt;(nginx)" style="shape=hexagon;html=1;" vertex="1" parent="1"><mxGeometry x="260" y="60" width="140" height="80" as="geometry"/></mxCell>
<mxCell id="a3" value="&lt;b&gt;Database&lt;/b&gt;&lt;div&gt;Postgres&lt;/div&gt;" style="shape=cylinder3;whiteSpace=wrap;html=1;" vertex="1" parent="1"><mxGeometry x="500" y="50" width="80" height="100" as="geometry"/></mxCell>
<mxCell id="e1" value="HTTP" style="endArrow=classic;html=1;" edge="1" parent="1" source="a1" target="a2"><mxGeometry relative="1" as="geometry"><Array as="points"><mxPoint x="200" y="30"/></Array></mxGeometry></mxCell>
<mxCell id="e2" style="endArrow=none;startArrow=none;html=1;dashed=1" edge="1" parent="1" source="a2" target="a3"><mxGeometry relative="1" as="geometry"/></mxCell>
<mxCell id="e3" style="startArrow=open;endArrow=open;html=1;" edge="1" parent="1" source="a3" target="a1"><mxGeometry relative="1" as="geometry"/></mxCell>
<mxCell id="e4" style="startArrow=block;endArrow=none;" edge="1" parent="1" source="a3" target="a2"><mxGeometry relative="1" as="geometry"/></mxCell>
<mxCell id="e5" edge="1" parent="1" source="a1" target="a1"><mxGeometry relative="1" as="geometry"/></mxCell>
<mxCell id="e6" edge="1" parent="1" source="a1"><mxGeometry relative="1" as="geometry"><mxPoint x="100" y="300" as="targetPoint"/></mxGeometry></mxCell>
<mxCell id="lbl" value="TLS" style="edgeLabel;html=1;align=center;verticalAlign=middle;resizable=0;points=[];" vertex="1" connectable="0" parent="e1"><mxGeometry x="-0.1" relative="1" as="geometry"><mxPoint as="offset"/></mxGeometry></mxCell></root></mxGraphModel></diagram></mxfile>
```

DDN

```
view "Overview" as ddn@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
    element "a1" as object : "Browser"
        with
            position
                x 25
                y 60
            size
                width 150
                height 60
            pinned true
    element "a2" as object : "Web server (nginx)"
        with
            position
                x 219
                y 60
            size
                width 222
                height 80
            pinned true
    element "a3" as object : "Database Postgres"
        with
            position
                x 433.5
                y 50
            size
                width 213
                height 100
            pinned true
    connect "a1" to "a2" as depends : "HTTP"
    connect "a2" to "a3" as assoc
    connect "a3" to "a1" as depends
    connect "a1" to "a3" as depends
    connect "a2" to "a3" as depends
```

## Containers and swimlanes

draw.io

```
<mxfile><diagram id="p1" name="Order flow">1Zhfc5s4EMA/DY/NgLBd59HYSTpzvksnnrt7lpEKaoWWEeuA++lvBMKGCP/JHE6nb2hZCe1vV7srvHCZVU+a5umfwLj0iM8qL1x5hATE9z1CjGTfSOatINGCWaWjYCN+cits1XaC8aKniAASRd4XxqAUj7Eno1pD2Vf7BrL/1Zwm3BFsYipd6b+CYWqtIJ+P8i9cJGn75WB237zJaKtsLSlSyqDsiMIHL1xqAGyesmrJpYHXcmnmPZ54e9iY5gqdCf5iaE4OIJtpr1TurIXPmnFtVtIQ86Kwm8V9S6AoRSap4l4YpaDFT1BIpReufC+MylQg3+Q0NrqlprlRwsy8DrwwKpBqtD4Njb79ONfIq5NmBAc4WfXEIeOo9x7x7YRPQRtBNqI+Tey4PPpn1uqkHd+EMyukNiaSw+JHzh55tNhOUjQwAgfjclcgZIbkr+bXevkkwrAP0MU3/TyAL5iPh484+DYp5L8fugOTG8GD7XeT1Igv6ZbLZuZXaWwmPjTnlnTQojUJSsV1I1ooZc3UArRAu/FUJGkjl0L9sDJEk1QXZj/kkVc0yyW/iyGzC5jvpiAZ14V7UK2TO87TsFOMM+uPC+66yjuHg3fSPbO+e6audwIy4J13J4Z6aJ3T+urvguvnAX95ZNr4g0zrKmAq11svRbB940nyDrZXwyNn4b2lN7spvQ6uk6miyJ084eSIsQLrPJvJ9CKbyQCayTgps3LLTV213WLNWcI3dggaU0hAUflwlEbH0DFZ8aizBsgts+8ccW9zJ90hDBE1HzpfwYlfwE7HvJ+akOqE40CQd5hrLimK1/76/xehW3JceIotTMvohatY0qIQ8ajmnomyW1gsssQxeQ0JuFU2pbl5FFndC0fmsIiYyrXJYV+hEChAeeFqC4iQeWFEi7xptb+JykRSZGeuGEXqhYtmSB5zlXhkKf6Jnl9K/4+nBMbpAKeT/lkcaGAm84GzOB8Fa4GXA6klmlWJuRXd0bKY3EmabRm9DYLgYxlg5TBYeMRXgNxhgbzCfgKhUiQmnmKu0BTA28SEC2Q+kKDJOAkat+69yhS4gduUDQ2k2zodO31qbJpc0XQGQT2WkuaFqNXrnB2nQrI13cMO24XaUVSfyJfm1hvU2b5cC1VfoEe6f80un75giPT9OKS1WwrPM34x+dy9PnS5X03Gutlls+/fDi6xCMdhEbssBDtJI6caBZUvPEaqkjr43tsn6ROh0bH3/obmuiVcKPwV9lZ9Wz/GfEn3LoC/ALmbZFxL7BZeRZtIrvldlLbR1L2n81hzF/qVbfb+fJd96b/E0FkaqcVOBXPpfhGMcdX8u8vd0nbS6AHM78iwH0KhHh5/PtbvOr9ww4f/AA==</diagram></mxfile>
```

DDN

```
view "Order flow" as ddn@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
        regions
            item
                id "Order process group"
                name "Order process"
                bounds
                    x -100
                    y -40
                    width 600
                    height 360
            item
                id "Customer group"
                name "Customer"
                parent "Order process group"
                bounds
                    x -70
                    y -40
                    width 570
                    height 180
                members
                    item
                        id "t1"
            item
                id "Shop group"
                name "Shop"
                parent "Order process group"
                bounds
                    x -70
                    y 140
                    width 570
                    height 180
                members
                    item
                        id "t2"
                    item
                        id "sp"
    element "t1" as object : "Place order"
        data
            key.type.value
            "owner".string."Ann"
            "priority".string."high"
        with
            id "t1"
            position
                x -29.5
                y 10
            size
                width 159
                height 60
            pinned true
    element "t2" as object : "%owner% ships"
        data
            key.type.value
            "owner".string."Bob"
        with
            id "t2"
            position
                x 161.5
                y 200
            size
                width 177
                height 60
            pinned true
    element "sp" as object : " "
        with
            id "sp"
            position
                x 325
                y 190
            size
                width 150
                height 60
            pinned true
    element "img" as object : "Logo"
        with
            position
                x 489
                y 14
            size
                width 150
                height 60
            pinned true
    element "st" as object : " "
        with
            position
                x 489
                y 114
            size
                width 150
                height 60
            pinned true
    element "tx" as object : "A note"
        with
            position
                x 505
                y 180
            size
                width 150
                height 60
            pinned true
    element "tbl" as object : "Users"
        data
            column1.column2
            "id"."int"
        with
            position
                x 610
                y 0
            size
                width 240
                height 130
            pinned true
    connect "t1" to "t2" as depends : "Orders"
```

## An entity diagram

draw.io

```
<mxfile><diagram id="WIyWlLk6GJQsqaUBKTNV-1" name="ER">7Zlfb9owEMA/jR83hWSptscllE4aUye698mLD2LNsaPzQaCffnLs8KcpFUwdnYA33/l8OPc7n3OEJXm1vENel9+MAMWSW5bkaAz5UbXMQSkWR1KwZMjiOGJxzOLRntlBOxvVHEHTIQuKuSW/ZsHVHLwyn1syFaCfsLRSYcKWvHZD4r+cKrPEkR7ko9MlEUuywmjiUgOyZDhoZaV4bWVr7jWlVGLMV2ZOnaNOyqZyCWJiGhts0TRjqcGJzvnUaHoIm3HTXMmZZsmwAE3uFzMEKx9hzC0Fi5IqFYbhIQEJlntj1apCoO7AVEC4YnEUFnzwoYxWu2IjBZVh/cegK0HOyuD0U9Bx6+XZ2vGGC4tHAc1+TO8w6pF6mdDENC4IBuWj46JCHLeptXIjK8U1fAEunqgyI1Zd9KVSuVHGodVGQ4+uMxJo6h8cZ0BBURupqX3wNGNpFrE4j96nLB2yOGdpNtjI6bA1R8qNtoRctlCAW2rAAc3I1MGpgmnnH0Oc3fiXITJVEA7i3WV/H3lgnBzIOHktxr/7jL9/3Uu55kiSqwkUxPVMeSZaO3HD5Blwz4ZyJ3zbcX167swCcKpcbg1LKQRolmRNKQkeal44owZ5/RenbyvJ+0C2CCRHAgjONlE62htXBKg5QWbmWtge1fU+Dwe96IOW4o1BdwXV22a25oXUs7FfefNW5Jf7j2L6qplwkLt/kAo4uNb1E9f1m5PX9SMYn2NV3/NmdXZVvY9Z8wouu66//FZ9lnXdoOglwj2Ka0vVa6nerqcyKK4t1atfvSHz/4uOyhG+5IZqk+FnffO6x7y2UwdyP/Nb99pMnbyin7KXait6n/Dooir6+fdSbUXvYy7Cd4mfF17aL7ChQlA95CBm0B060CRpNQHFSRp9u5nxR9PX8UG8G3HQ4jNiC+l2UnEt7vW6BduZWHnjkVQ718OW7DfndvRyJxRH1syxgP6FRd2NcMQ/4YPoGRBrJbbRWOzu6Ijqy+LR5kOkZ7b9nfIP</diagram></mxfile>
```

DDN

```
view "ER" as ddn@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
    element "cust" as object : "Customer"
        data
            column1.column2
            "PK"."id"
            ."name"
        with
            position
                x 10
                y 5
            size
                width 240
                height 160
            pinned true
    element "ord" as object : "Order"
        data
            column1.column2
            "PK"."id"
            "FK"."customer_id"
        with
            position
                x 370
                y 5
            size
                width 240
                height 160
            pinned true
    connect "ord" to "cust" as depends
    connect "cust" to "ord" as depends
```

## Other formats DDN can read

- [Mermaid](DDN-guide-from-mermaid)

- [Graphviz DOT](DDN-guide-from-dot)

- [PlantUML](DDN-guide-from-plantuml)

- [Structurizr DSL](DDN-guide-from-structurizr)

- [BPMN 2.0 XML](DDN-guide-from-bpmn)

- [GraphML](DDN-guide-from-graphml)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-drawio.html). Current contract: `ddn-next-1`, utility API 1.0.

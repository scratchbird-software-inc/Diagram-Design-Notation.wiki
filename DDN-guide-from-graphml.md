[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from GraphML? Welcome.

GraphML is the XML file format for graphs. yEd, Gephi, NetworkX, igraph, Cytoscape and many other tools save it. DDN reads it, keeps the layout yEd drew, and checks the result.

## Convert a graph

The converters are a tool of their own: use the [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)  page (choose **GraphML**), or the command line: `node ddn-convert.mjs graphml graph.graphml > graph.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error; `--graph 2` or `--graph H` picks another graph of the file). The report lists everything that was approximated or left out, with its line.

## What a graph becomes

- **A graph** becomes a general DDN diagram (`ddn@1`): every node is a box with its label, every edge a connection with its label. A directed edge becomes a dependency arrow (source depends on target) and an undirected edge a plain *associated* line, because a GraphML edge carries no meaning beyond its direction.

- **Data you attached** to a node (its weight, colour name, type, anything) becomes a small table on the node; data on an edge goes into its description.

- **Groups** (a node that holds a graph, as yEd folders and groups do) become groups, nested as in the file.

- **yEd positions are kept:** where the file records each shape's place and size (and each group's bounds), DDN draws it there (pinned); arrowheads and edge labels are kept too. A file with no positions is laid out by DDN.

## What is left out

- **Not carried:** colours, fonts, line styles, the bends of each connection, ports, descriptions and links to other documents. The report says so, once for each kind of thing.

- **Not drawn:** hyperedges (an edge between more than two nodes), an edge from a node to itself, and an edge that ends at a group. Each is named in the report.

- **Never fetched:** a DOCTYPE or an external entity in the XML is ignored, never loaded.

## A small graph with data (NetworkX style)

GraphML

```
<?xml version='1.0' encoding='utf-8'?>
<graphml xmlns="http://graphml.graphdrawing.org/xmlns" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://graphml.graphdrawing.org/xmlns http://graphml.graphdrawing.org/xmlns/1.0/graphml.xsd">
  <key id="d1" for="edge" attr.name="weight" attr.type="double"/>
  <key id="d0" for="node" attr.name="color" attr.type="string"><default>green</default></key>
  <key id="d2" for="node" attr.name="name" attr.type="string"/>
  <graph id="G" edgedefault="undirected">
    <node id="n0"><data key="d0">blue</data><data key="d2">Alice</data></node>
    <node id="n1"><data key="d2">Bob</data></node>
    <node id="n2"/>
    <edge source="n0" target="n1"><data key="d1">0.5</data></edge>
    <edge source="n1" target="n2"/>
    <edge source="n2" target="n0" directed="true"/>
  </graph>
</graphml>
```

DDN

```
view "G" as ddn@1
    element "n0" as object : "Alice"
        data
            key.type.value
            "color".string."blue"
    element "n1" as object : "Bob"
        data
            key.type.value
            "color".string."green"
    element "n2" as object
        data
            key.type.value
            "color".string."green"
    connect "n0" to "n1" as assoc
        with
            description "weight: 0.5"
    connect "n1" to "n2" as assoc
    connect "n2" to "n0" as depends
```

## A yEd diagram with pinned positions

GraphML

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<graphml xmlns="http://graphml.graphdrawing.org/xmlns" xmlns:y="http://www.yworks.com/xml/graphml" xmlns:yed="http://www.yworks.com/xml/yed/3">
  <key for="node" id="d6" yfiles.type="nodegraphics"/>
  <key for="edge" id="d9" yfiles.type="edgegraphics"/>
  <graph edgedefault="directed" id="G">
    <node id="n0"><data key="d6"><y:ShapeNode><y:Geometry height="30.0" width="80.0" x="40.0" y="40.0"/><y:Fill color="#FFCC00"/><y:NodeLabel>Idea</y:NodeLabel><y:Shape type="roundrectangle"/></y:ShapeNode></data></node>
    <node id="n1"><data key="d6"><y:ShapeNode><y:Geometry height="30.0" width="80.0" x="240.0" y="40.0"/><y:NodeLabel>Prototype</y:NodeLabel><y:Shape type="rectangle"/></y:ShapeNode></data></node>
    <node id="n2"><data key="d6"><y:ShapeNode><y:Geometry height="50.0" width="90.0" x="140.0" y="180.0"/><y:NodeLabel>Is it fun?</y:NodeLabel><y:Shape type="diamond"/></y:ShapeNode></data></node>
    <node id="n3"><data key="d6"><y:ShapeNode><y:Geometry height="30.0" width="80.0" x="360.0" y="190.0"/><y:NodeLabel>Ship it</y:NodeLabel></y:ShapeNode></data></node>
    <edge id="e0" source="n0" target="n1"><data key="d9"><y:PolyLineEdge><y:Arrows source="none" target="standard"/><y:EdgeLabel>build</y:EdgeLabel></y:PolyLineEdge></data></edge>
    <edge id="e1" source="n1" target="n2"><data key="d9"><y:PolyLineEdge><y:Path sx="0.0" sy="15.0" tx="0.0" ty="-25.0"><y:Point x="280.0" y="205.0"/></y:Path><y:Arrows source="none" target="standard"/><y:EdgeLabel>play</y:EdgeLabel></y:PolyLineEdge></data></edge>
    <edge id="e2" source="n2" target="n3"><data key="d9"><y:PolyLineEdge><y:Arrows source="none" target="standard"/><y:EdgeLabel>yes</y:EdgeLabel></y:PolyLineEdge></data></edge>
    <edge id="e3" source="n2" target="n0"><data key="d9"><y:PolyLineEdge><y:Arrows source="none" target="standard"/><y:EdgeLabel>no</y:EdgeLabel></y:PolyLineEdge></data></edge>
  </graph>
</graphml>
```

DDN

```
view "G" as ddn@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
    element "n0" as object : "Idea"
        with
            position
                x 5
                y 25
            size
                width 150
                height 60
            pinned true
    element "n1" as object : "Prototype"
        with
            position
                x 205
                y 25
            size
                width 150
                height 60
            pinned true
    element "n2" as object : "Is it fun?"
        with
            position
                x 110
                y 175
            size
                width 150
                height 60
            pinned true
    element "n3" as object : "Ship it"
        with
            position
                x 325
                y 175
            size
                width 150
                height 60
            pinned true
    connect "n0" to "n1" as depends : "build"
    connect "n1" to "n2" as depends : "play"
    connect "n2" to "n3" as depends : "yes"
    connect "n2" to "n0" as depends : "no"
```

## A yEd diagram with a group, positions kept

GraphML

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<graphml xmlns="http://graphml.graphdrawing.org/xmlns" xmlns:java="http://www.yworks.com/xml/yfiles-common/1.0/java" xmlns:y="http://www.yworks.com/xml/graphml" xmlns:yed="http://www.yworks.com/xml/yed/3" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <key for="graphml" id="d0" yfiles.type="resources"/>
  <key for="port" id="d1" yfiles.type="portgraphics"/>
  <key for="node" id="d6" yfiles.type="nodegraphics"/>
  <key for="edge" id="d9" yfiles.type="edgegraphics"/>
  <graph edgedefault="directed" id="G">
    <node id="n0" yfiles.foldertype="group">
      <data key="d6">
        <y:ProxyAutoBoundsNode>
          <y:Realizers active="0">
            <y:GroupNode>
              <y:Geometry height="200.0" width="300.0" x="20.0" y="20.0"/>
              <y:Fill color="#F5F5F5" transparent="false"/>
              <y:NodeLabel modelName="internal" position="t">Backend</y:NodeLabel>
              <y:Shape type="roundrectangle"/>
            </y:GroupNode>
          </y:Realizers>
        </y:ProxyAutoBoundsNode>
      </data>
      <graph edgedefault="directed" id="n0:">
        <node id="n0::n0">
          <data key="d6"><y:ShapeNode><y:Geometry height="40.0" width="100.0" x="50.0" y="60.0"/><y:Fill color="#FFCC00"/><y:NodeLabel>API</y:NodeLabel><y:Shape type="rectangle"/></y:ShapeNode></data>
        </node>
        <node id="n0::n1">
          <data key="d6"><y:ShapeNode><y:Geometry height="40.0" width="100.0" x="180.0" y="140.0"/><y:NodeLabel>Database</y:NodeLabel><y:Shape type="ellipse"/></y:ShapeNode></data>
        </node>
        <edge id="e0" source="n0::n0" target="n0::n1">
          <data key="d9"><y:PolyLineEdge><y:Path sx="0.0" sy="0.0" tx="0.0" ty="0.0"><y:Point x="230.0" y="80.0"/></y:Path><y:Arrows source="none" target="standard"/><y:EdgeLabel>reads</y:EdgeLabel></y:PolyLineEdge></data>
        </edge>
      </graph>
    </node>
    <node id="n1">
      <data key="d6"><y:ShapeNode><y:Geometry height="40.0" width="100.0" x="60.0" y="300.0"/><y:NodeLabel>Browser</y:NodeLabel></y:ShapeNode></data>
    </node>
    <edge id="e1" source="n1" target="n0::n0">
      <data key="d9"><y:PolyLineEdge><y:Arrows source="standard" target="standard"/><y:EdgeLabel>HTTP</y:EdgeLabel></y:PolyLineEdge></data>
    </edge>
    <edge id="e2" source="n1" target="n0"><data key="d9"><y:PolyLineEdge><y:Arrows source="none" target="none"/></y:PolyLineEdge></data></edge>
  </graph>
</graphml>
```

DDN

```
view "G" as ddn@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
        regions
            item
                id "Backend group"
                name "Backend"
                bounds
                    x 20
                    y 20
                    width 300
                    height 200
                members
                    item
                        id "n0::n0"
                    item
                        id "n0::n1"
    element "n0::n0" as object : "API"
        with
            id "n0::n0"
            position
                x 25
                y 50
            size
                width 150
                height 60
            pinned true
    element "n0::n1" as object : "Database"
        with
            id "n0::n1"
            position
                x 155
                y 130
            size
                width 150
                height 60
            pinned true
    element "n1" as object : "Browser"
        with
            position
                x 35
                y 290
            size
                width 150
                height 60
            pinned true
    connect "n0::n0" to "n0::n1" as depends : "reads"
    connect "n1" to "n0::n0" as depends : "HTTP"
    connect "n0::n0" to "n1" as depends : "HTTP"
```

## Other formats DDN can read

- [Mermaid](DDN-guide-from-mermaid)

- [Graphviz DOT](DDN-guide-from-dot)

- [PlantUML](DDN-guide-from-plantuml)

- [Structurizr DSL](DDN-guide-from-structurizr)

- [BPMN 2.0 XML](DDN-guide-from-bpmn)

- [draw.io](DDN-guide-from-drawio)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-graphml.html). Current contract: `ddn-next-1`, utility API 1.0.

[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from PlantUML? Welcome.

PlantUML is one of the most widely used ways to write a diagram as text. DDN reads it too, and turns it into a diagram that DDN lays out and checks.

## Convert a diagram

The converters are a tool of their own: use the [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)  page (choose **PlantUML**), or the command line: `node ddn-convert.mjs plantuml diagram.puml > diagram.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error; `--diagram 2` converts the second diagram of a file). The report lists everything that was approximated or left out, with its line.

## Which diagrams are read

- **Behaviour:** sequence, activity (new and old syntax), state, timing.

- **Structure:** class, object, entity (crow's foot), use case, component, deployment, network (nwdiag), C4.

- **Outlines and data:** mind map, WBS, Gantt, JSON, YAML, Chen ER, Salt wireframes, EBNF.

A diagram kind DDN has no counterpart for (ArchiMate, ditaa, and a few others) is reported, never guessed.

## What carries over, and what changes

- **Meaning carries over:** every participant, message, class, member, state, transition, task and link.

- **Positions do not:** DDN lays the diagram out itself, the same way every time.

- **Styling is reported:** colours, `skinparam`, themes, sprites and links are listed in the report rather than copied, because DDN styles by diagram type and by your own settings.

- **The preprocessor is not run:** `!include`, `!if` and functions are reported. Simple `!define` names are expanded.

## A sequence diagram

PlantUML

```
@startuml
title Sign in
actor User
participant Web
database Store
User -> Web : open page
Web -> Store : find user
Store --> Web : user
alt password ok
  Web --> User : welcome
else password wrong
  Web --> User : try again
end
@enduml
```

DDN

```
view "Sign in" as uml.sequence@2
    element "User" as uml.actor
    element "Web" as object
    element "Store" as database
    connect "User" to "Web" as uml.message named "message 1" : "open page"
        with
            id "message 1"
            metadata
                x_message
                    sort "synch"
    connect "Web" to "Store" as uml.message named "message 2" : "find user"
        with
            id "message 2"
            metadata
                x_message
                    sort "synch"
    connect "Store" to "Web" as uml.message named "message 3" : "user"
        with
            id "message 3"
            metadata
                x_message
                    sort "reply"
    connect "Web" to "User" as uml.message named "message 4" : "welcome"
        with
            id "message 4"
            metadata
                x_message
                    sort "reply"
                x_fragment
                    operator "alt"
                    operands
                        item
                            guard "password ok"
                            messages
                                item
                                    id "message 4"
                        item
                            guard "password wrong"
                            messages
                                item
                                    id "message 5"
    connect "Web" to "User" as uml.message named "message 5" : "try again"
        with
            id "message 5"
            metadata
                x_message
                    sort "reply"
```

## A class diagram

PlantUML

```
@startuml
interface Shape {
  +area() : double
}
abstract class Base {
  #name : String
}
class Circle {
  -radius : double
  +area() : double
}
Base <|-- Circle
Shape <|.. Circle
Circle "1" *-- "many" Point : points
@enduml
```

DDN

```
element "Shape area" as field : "area()"
    with
        content
            parent
                id "Shape"
            ordinal 0
            datatype "double"
        metadata
            x_member
                kind "operation"
                visibility "public"
element "Base name" as field : "name"
    with
        content
            parent
                id "Base"
            ordinal 0
            datatype "String"
        metadata
            x_member
                kind "attribute"
                visibility "protected"
element "Circle radius" as field : "radius"
    with
        content
            parent
                id "Circle"
            ordinal 0
            datatype "double"
        metadata
            x_member
                kind "attribute"
                visibility "private"
element "Circle area" as field : "area()"
    with
        content
            parent
                id "Circle"
            ordinal 1
            datatype "double"
        metadata
            x_member
                kind "operation"
                visibility "public"

view "Classes" as uml.structure@2
    element "Shape" as uml.interface
        with
            id "Shape"
    element "Base" as uml.class : "«abstract» Base"
        with
            id "Base"
    element "Circle" as uml.class
        with
            id "Circle"
    connect "Circle" to "Base" as uml.generalization
    connect "Circle" to "Shape" as uml.realization
```

## An activity diagram

PlantUML

```
@startuml
start
:Read the order;
if (In stock?) then (yes)
  :Pack it;
else (no)
  :Back-order it;
endif
fork
  :Print the label;
fork again
  :Send the email;
end fork
stop
@enduml
```

DDN

```
view "Activity" as uml.activity@2
    element "Start" as flow.start
    element "Read the order" as flow.process
    element "In stock?" as flow.decision
    element "Pack it" as flow.process
    element "Back-order it" as flow.process
    element "Merge" as flow.merge
    element "Fork" as flow.forkjoin
    element "Print the label" as flow.process
    element "Send the email" as flow.process
    element "Join" as flow.forkjoin
    element "End" as flow.end
    connect "Start" to "Read the order" as uml.flow
    connect "Read the order" to "In stock?" as uml.flow
    connect "In stock?" to "Pack it" as uml.flow : "yes"
    connect "In stock?" to "Back-order it" as uml.flow : "no"
    connect "Pack it" to "Merge" as uml.flow
    connect "Back-order it" to "Merge" as uml.flow
    connect "Merge" to "Fork" as uml.flow
    connect "Fork" to "Print the label" as uml.flow
    connect "Fork" to "Send the email" as uml.flow
    connect "Print the label" to "Join" as uml.flow
    connect "Send the email" to "Join" as uml.flow
    connect "Join" to "End" as uml.flow
```

## A state diagram

PlantUML

```
@startuml
[*] --> Idle
Idle --> Running : start
Running --> Idle : stop
Running --> [*] : fail
@enduml
```

DDN

```
view "States" as uml.statemachine@1
    element "start" as state.initial
    element "Idle" as state.state
    element "Running" as state.state
    element "end" as state.final
    connect "start" to "Idle" as state.transition
    connect "Idle" to "Running" as state.transition : "start"
        with
            metadata
                x_transition
                    event "start"
    connect "Running" to "Idle" as state.transition : "stop"
        with
            metadata
                x_transition
                    event "stop"
    connect "Running" to "end" as state.transition : "fail"
        with
            metadata
                x_transition
                    event "fail"
```

## A use case diagram

PlantUML

```
@startuml
left to right direction
actor Customer
rectangle Shop {
  usecase "Browse" as UC1
  usecase "Pay" as UC2
  usecase "Check card" as UC3
}
Customer --> UC1
Customer --> UC2
UC2 ..> UC3 : <<include>>
@enduml
```

DDN

```
view "Use case diagram" as uml.usecase@1
    with
        layout
            direction "right"
        regions
            item
                id "Shop frame"
                name "Shop"
                members
                    item
                        id "Browse"
                    item
                        id "Pay"
                    item
                        id "Check card"
    element "Customer" as uml.actor
    element "Browse" as uml.usecase
        with
            id "Browse"
    element "Pay" as uml.usecase
        with
            id "Pay"
    element "Check card" as uml.usecase
        with
            id "Check card"
    connect "Customer" to "Browse" as uml.uses
    connect "Customer" to "Pay" as uml.uses
    connect "Pay" to "Check card" as uml.include
```

## A mind map

PlantUML

```
@startmindmap
* Plan the trip
** Travel
*** Flights
*** Hotel
-- Budget
-- Packing
@endmindmap
```

DDN

```
view "Mind map" as mindmap.basic@1
    element "Plan the trip" as object
    element "Travel" as object
    element "Flights" as object
    element "Hotel" as object
    element "Budget" as object
    element "Packing" as object
    connect "Plan the trip" to "Travel" as assoc
        with
            id "branch Travel"
    connect "Travel" to "Flights" as assoc
    connect "Travel" to "Hotel" as assoc
    connect "Plan the trip" to "Budget" as assoc
        with
            id "branch Budget"
    connect "Plan the trip" to "Packing" as assoc
        with
            id "branch Packing"
    use "branch Travel" named "appearance:branch Travel"
        with
            id "appearance:branch Travel"
            route.source_side "east"
    use "branch Budget" named "appearance:branch Budget"
        with
            id "appearance:branch Budget"
            route.source_side "west"
    use "branch Packing" named "appearance:branch Packing"
        with
            id "appearance:branch Packing"
            route.source_side "west"
```

## A Gantt chart

PlantUML

```
@startgantt
Project starts 2026-03-02
[Design] lasts 5 days
[Build] lasts 10 days
[Build] starts at [Design]'s end
[Launch] happens at [Build]'s end
@endgantt
```

DDN

```
view "Schedule" as timeline.basic@1
    with
        projection
            options
                records
                    item
                        id "Design"
                    item
                        id "Build"
                    item
                        id "Launch"
                start "metadata.x_record.start"
                end "metadata.x_record.end"
                label "title"
                dependencies
                    item
                        id "Design before Build"
                    item
                        id "Build before Launch"
    element "Design" as activity
        with
            id "Design"
            metadata
                x_record
                    start "2026-03-02"
                    end "2026-03-07"
                    duration "5d"
    element "Build" as activity
        with
            id "Build"
            metadata
                x_record
                    start "2026-03-07"
                    end "2026-03-17"
                    duration "10d"
    element "Launch" as activity
        with
            id "Launch"
            metadata
                x_record
                    start "2026-03-17"
                    end "2026-03-17"
                    milestone true
    connect "Design" to "Build" as analysis.precedes
        with
            id "Design before Build"
    connect "Build" to "Launch" as analysis.precedes
        with
            id "Build before Launch"
```

## A C4 system context

PlantUML

```
@startuml
!include <C4/C4_Context>
Person(customer, "Customer")
System(shop, "Online shop", "Sells things")
System_Ext(bank, "Bank")
Rel(customer, shop, "Buys from")
Rel(shop, bank, "Takes payment from")
@enduml
```

DDN

```
view "C4 view" as c4.context@1
    element "Customer" as c4.person
    element "Online shop" as c4.system
        with
            description "Sells things"
    element "Bank" as c4.system
        with
            metadata
                x_c4tag
                    tags
                        item "external"
    connect "Customer" to "Online shop" as c4.rel : "Buys from"
    connect "Online shop" to "Bank" as c4.rel : "Takes payment from"
```

## Other formats DDN can read

- [Mermaid](DDN-guide-from-mermaid)

- [Graphviz DOT](DDN-guide-from-dot)

- [Structurizr DSL](DDN-guide-from-structurizr)

- [BPMN 2.0 XML](DDN-guide-from-bpmn)

- [GraphML](DDN-guide-from-graphml)

- [draw.io](DDN-guide-from-drawio)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-plantuml.html). Current contract: `ddn-next-1`, utility API 1.0.

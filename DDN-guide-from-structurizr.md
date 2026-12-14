[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from Structurizr? Welcome.

Structurizr is a popular way to describe a software architecture as text, once, and draw it at several levels. DDN reads its DSL too, and turns each view into a C4 diagram that DDN lays out and checks.

## Convert a view

The converters are a tool of their own: use the [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)  page (choose **Structurizr DSL**), or the command line: `node ddn-convert.mjs structurizr workspace.dsl > view.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error; `--view 2` or `--view Containers` picks another view). A workspace holds several views of one model, and DDN converts one at a time. The report lists everything that was approximated or left out, with its line.

## What becomes what

- **A system context view** becomes a DDN system context diagram, a **container view** a container diagram (the system is the frame), a **component view** a component diagram (the container is the frame), a **dynamic view** a dynamic diagram with numbered steps, and a **deployment view** a deployment diagram with its nested nodes.

- **Relationships between inner elements** are drawn between the nearest drawn elements, as Structurizr does with its implied relationships.

- **Tags** named `External` or `Existing System` mark an external element; `Database` and `Queue` pick the matching shape.

## What carries over, and what changes

- **Meaning carries over:** every person, system, container, component, deployment node, relationship, description and technology.

- **Positions do not:** DDN lays the diagram out itself, the same way every time.

- **Styling is reported:** `styles`, themes, branding and `autoLayout` are listed in the report rather than copied.

- **Not run:** `!include`, `!script`, `!plugin` and `!docs` are reported. `!constant` and `!identifiers hierarchical` are understood.

## The workspace used below

```
workspace "Big Bank plc" "Internet banking." {
    model {
        customer = person "Personal Banking Customer" "A customer of the bank."
        mainframe = softwareSystem "Mainframe Banking System" "Core banking data." "Existing System"
        email = softwareSystem "E-mail System" "Microsoft Exchange." "External"
        ibs = softwareSystem "Internet Banking System" "Lets customers view accounts." {
            web = container "Web Application" "Delivers the static content." "Java and Spring MVC"
            spa = container "Single-Page Application" "The banking UI." "JavaScript and Angular" "Browser"
            api = container "API Application" "JSON/HTTPS API." "Java and Spring MVC" {
                signin = component "Sign In Controller" "Lets users sign in." "Spring MVC Rest Controller"
                security = component "Security Component" "Sign-in logic." "Spring Bean"
                signin -> security "Uses"
            }
            db = container "Database" "Stores user data." "Oracle" "Database"
        }
        customer -> ibs "Views account balances, and makes payments using"
        customer -> web "Visits bigbank.com using" "HTTPS"
        web -> spa "Delivers to the customer's web browser"
        spa -> signin "Makes API calls to" "JSON/HTTPS"
        api -> mainframe "Makes API calls to" "XML/HTTPS"
        security -> db "Reads from and writes to" "JDBC"
        ibs -> email "Sends e-mail using"
        email -> customer "Sends e-mails to"

        live = deploymentEnvironment "Live" {
            dn = deploymentNode "Big Bank server" "" "Ubuntu 16.04" {
                tomcat = deploymentNode "Apache Tomcat" "" "Tomcat 8" {
                    wi = containerInstance web
                    ai = containerInstance api
                }
                dbs = deploymentNode "Oracle" "" "Oracle 12c" {
                    di = containerInstance db
                }
            }
        }
    }
    views {
        systemContext ibs "SystemContext" "The system context." {
            include *
            autoLayout
        }
        container ibs "Containers" {
            include *
            autoLayout lr
        }
        component api "Components" {
            include *
        }
        dynamic api "SignIn" "Sign in." {
            spa -> signin "Submits credentials to"
            signin -> security "Calls isAuthenticated() on"
            security -> db "select * from users"
        }
        deployment ibs "Live" "LiveDeployment" {
            include *
        }
        styles {
            element "Person" { shape person }
        }
        theme default
    }
}
```

## A system context view

Structurizr view 1

Context

DDN

```
view "SystemContext" as c4.context@1
    element "Internet Banking System" as c4.system
        with
            description "Lets customers view accounts."
    element "Personal Banking Customer" as c4.person
        with
            description "A customer of the bank."
    element "Mainframe Banking System" as c4.system
        with
            description "Core banking data."
            metadata
                x_c4tag
                    tags
                        item "external"
    element "E-mail System" as c4.system
        with
            description "Microsoft Exchange."
            metadata
                x_c4tag
                    tags
                        item "external"
    connect "Personal Banking Customer" to "Internet Banking System" as c4.rel : "Views account balances, and makes payments using"
    connect "Personal Banking Customer" to "Internet Banking System" as c4.rel : "Visits bigbank.com using"
        with
            description "[HTTPS]"
    connect "Internet Banking System" to "Mainframe Banking System" as c4.rel : "Makes API calls to"
        with
            description "[XML/HTTPS]"
    connect "Internet Banking System" to "E-mail System" as c4.rel : "Sends e-mail using"
    connect "E-mail System" to "Personal Banking Customer" as c4.rel : "Sends e-mails to"
```

## A container view

Structurizr view 2

Containers

DDN

```
view "Containers" as c4.container@1
    with
        regions
            item
                id "Internet Banking System frame"
                name "Internet Banking System"
                scope
                    id "Internet Banking System"
                members
                    item
                        id "Web Application"
                    item
                        id "Single-Page Application"
                    item
                        id "API Application"
                    item
                        id "Database"
    element "Web Application" as c4.container
        with
            id "Web Application"
            description "[Java and Spring MVC] Delivers the static content."
    element "Single-Page Application" as c4.container
        with
            id "Single-Page Application"
            description "[JavaScript and Angular] The banking UI."
    element "API Application" as c4.container
        with
            id "API Application"
            description "[Java and Spring MVC] JSON/HTTPS API."
    element "Database" as c4.store
        with
            id "Database"
            description "[Oracle] Stores user data."
    element "Personal Banking Customer" as c4.person
        with
            description "A customer of the bank."
    element "Mainframe Banking System" as c4.system
        with
            description "Core banking data."
            metadata
                x_c4tag
                    tags
                        item "external"
    element "Internet Banking System" as c4.system
        with
            id "Internet Banking System"
            description "Lets customers view accounts."
    connect "Personal Banking Customer" to "Web Application" as c4.rel : "Visits bigbank.com using"
        with
            description "[HTTPS]"
    connect "Web Application" to "Single-Page Application" as c4.rel : "Delivers to the customer's web browser"
    connect "Single-Page Application" to "API Application" as c4.rel : "Makes API calls to"
        with
            description "[JSON/HTTPS]"
    connect "API Application" to "Mainframe Banking System" as c4.rel : "Makes API calls to"
        with
            description "[XML/HTTPS]"
    connect "API Application" to "Database" as c4.rel : "Reads from and writes to"
        with
            description "[JDBC]"
```

## A component view

Structurizr view 3

Components

DDN

```
view "Components" as c4.component@1
    with
        regions
            item
                id "API Application frame"
                name "API Application"
                scope
                    id "API Application"
                members
                    item
                        id "Sign In Controller"
                    item
                        id "Security Component"
    element "Sign In Controller" as c4.component
        with
            id "Sign In Controller"
            description "[Spring MVC Rest Controller] Lets users sign in."
    element "Security Component" as c4.component
        with
            id "Security Component"
            description "[Spring Bean] Sign-in logic."
    element "Single-Page Application" as c4.container
        with
            description "[JavaScript and Angular] The banking UI."
    element "Database" as c4.store
        with
            description "[Oracle] Stores user data."
    element "API Application" as c4.container
        with
            id "API Application"
            description "JSON/HTTPS API."
    connect "Sign In Controller" to "Security Component" as c4.rel : "Uses"
    connect "Single-Page Application" to "Sign In Controller" as c4.rel : "Makes API calls to"
        with
            description "[JSON/HTTPS]"
    connect "Security Component" to "Database" as c4.rel : "Reads from and writes to"
        with
            description "[JDBC]"
```

## A dynamic view

Structurizr view 4

SignIn

DDN

```
view "SignIn" as c4.dynamic@1
    element "Single-Page Application" as c4.container
        with
            description "[JavaScript and Angular] The banking UI."
    element "Sign In Controller" as uml.component
        with
            description "[Spring MVC Rest Controller] Lets users sign in."
    element "Security Component" as uml.component
        with
            description "[Spring Bean] Sign-in logic."
    element "Database" as database
        with
            description "[Oracle] Stores user data."
    connect "Single-Page Application" to "Sign In Controller" as uml.message : "Submits credentials to"
        with
            metadata
                x_message
                    seq "1"
    connect "Sign In Controller" to "Security Component" as uml.message : "Calls isAuthenticated() on"
        with
            metadata
                x_message
                    seq "2"
    connect "Security Component" to "Database" as uml.message : "select * from users"
        with
            metadata
                x_message
                    seq "3"
```

## A deployment view

Structurizr view 5

LiveDeployment

DDN

```
view "LiveDeployment" as c4.deployment@1
    with
        regions
            item
                id "Big Bank server frame"
                name "Big Bank server"
                scope
                    id "Big Bank server"
                members
                    item
                        id "Apache Tomcat"
                    item
                        id "Oracle"
            item
                id "Apache Tomcat frame"
                name "Apache Tomcat"
                scope
                    id "Apache Tomcat"
                members
                    item
                        id "Web Application"
                    item
                        id "API Application"
            item
                id "Oracle frame"
                name "Oracle"
                scope
                    id "Oracle"
                members
                    item
                        id "Database"
    element "Web Application" as uml.component
        with
            id "Web Application"
            description "[Java and Spring MVC] Delivers the static content."
    element "API Application" as uml.component
        with
            id "API Application"
            description "[Java and Spring MVC] JSON/HTTPS API."
    element "Database" as uml.component
        with
            id "Database"
            description "[Oracle] Stores user data."
    element "Big Bank server" as uml.node
        with
            id "Big Bank server"
            description "[Ubuntu 16.04]"
    element "Apache Tomcat" as uml.node
        with
            id "Apache Tomcat"
            description "[Tomcat 8]"
    element "Oracle" as uml.node
        with
            id "Oracle"
            description "[Oracle 12c]"
```

## Other formats DDN can read

- [Mermaid](DDN-guide-from-mermaid)

- [Graphviz DOT](DDN-guide-from-dot)

- [PlantUML](DDN-guide-from-plantuml)

- [BPMN 2.0 XML](DDN-guide-from-bpmn)

- [GraphML](DDN-guide-from-graphml)

- [draw.io](DDN-guide-from-drawio)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-structurizr.html). Current contract: `ddn-next-1`, utility API 1.0.

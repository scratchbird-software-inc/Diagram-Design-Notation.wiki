[← All the formats DDN can read](DDN-guide-bring-your-diagrams)

Guide

# Coming from a BPMN tool? Welcome.

BPMN is the standard notation for business processes, and tools such as Camunda, Bizagi, Signavio and bpmn.io all save the same XML. DDN reads that file, keeps the layout you drew, and checks the result.

## Convert a process

The converters are a tool of their own: use the [DDN converter](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/ddn-converter.html)  page (choose **BPMN 2.0 XML**), or the command line: `node ddn-convert.mjs bpmn process.bpmn > process.ddn` (the file is on the [download page](DDN-download) ; the report goes to standard error; `--diagram 2` or `--diagram Process_2` picks another process or collaboration of the file). The report lists everything that was approximated or left out, with its line.

## What a BPMN file becomes

- **A process or collaboration** becomes a full DDN BPMN process diagram: pools and lanes, tasks and subprocesses (with loop, multi-instance and compensation markers), start, intermediate, boundary and end events with their triggers, the gateway types, data objects and stores, message flows, annotations and groups.

- **A choreography** and a **conversation** become the DDN choreography and conversation diagrams.

- **Your layout is kept.** Where the file records where each shape sits, DDN draws the shape there (pinned). A file with no layout is laid out by DDN.

## What carries over, and what changes

- **Meaning carries over:** every flow node, flow, pool, lane, name, trigger and gateway type.

- **Not carried:** colours and fonts, label positions, the bends of each connection (DDN routes them itself), scripts, and vendor extensions such as `camunda:` and `zeebe:`. The report says so, once for each kind of thing.

- **Task kinds** (user task, service task, and so on) are written into the task's description, because DDN does not draw them differently.

- **Repaired and reported:** where a file does something DDN's BPMN rules do not allow (an error start event outside an event subprocess, a message flow inside one pool, a gateway that neither splits nor joins), the item is repaired truthfully or left out, and the report names it.

- **Never fetched:** a DOCTYPE or an external entity in the XML is ignored, never loaded.

## A simple process

BPMN 2.0 XML

```
<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" xmlns:bioc="http://bpmn.io/schema/bpmn/biocolor/1.0" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" name="Order" isExecutable="true" camunda:historyTimeToLive="P1D">
    <bpmn:startEvent id="Start_1" name="Order received">
      <bpmn:outgoing>Flow_1</bpmn:outgoing>
    </bpmn:startEvent>
    <bpmn:userTask id="Task_1" name="Check stock" camunda:assignee="demo">
      <bpmn:extensionElements><camunda:formData/></bpmn:extensionElements>
      <bpmn:documentation>Look at the shelf</bpmn:documentation>
    </bpmn:userTask>
    <bpmn:exclusiveGateway id="GW_1" name="In stock?" default="Flow_4"/>
    <bpmn:serviceTask id="Task_2" name="Ship"/>
    <bpmn:endEvent id="End_1" name="Done"/>
    <bpmn:endEvent id="End_2" name="Backorder"><bpmn:messageEventDefinition/></bpmn:endEvent>
    <bpmn:sequenceFlow id="Flow_1" sourceRef="Start_1" targetRef="Task_1"/>
    <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="GW_1"/>
    <bpmn:sequenceFlow id="Flow_3" name="yes" sourceRef="GW_1" targetRef="Task_2"><bpmn:conditionExpression xsi:type="bpmn:tFormalExpression" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">${stock&gt;0}</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="Flow_4" name="no" sourceRef="GW_1" targetRef="End_2"/>
    <bpmn:sequenceFlow id="Flow_5" sourceRef="Task_2" targetRef="End_1"/>
  </bpmn:process>
  <bpmndi:BPMNDiagram id="D1">
    <bpmndi:BPMNPlane id="P1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="S1" bpmnElement="Start_1"><dc:Bounds x="152" y="102" width="36" height="36"/><bpmndi:BPMNLabel><dc:Bounds x="130" y="145" width="80" height="14"/></bpmndi:BPMNLabel></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="S2" bpmnElement="Task_1" bioc:stroke="#000" bioc:fill="#fff"><dc:Bounds x="240" y="80" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="S3" bpmnElement="GW_1" isMarkerVisible="true"><dc:Bounds x="395" y="95" width="50" height="50"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="S4" bpmnElement="Task_2"><dc:Bounds x="500" y="80" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="S5" bpmnElement="End_1"><dc:Bounds x="662" y="102" width="36" height="36"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="S6" bpmnElement="End_2"><dc:Bounds x="402" y="222" width="36" height="36"/></bpmndi:BPMNShape>
      <bpmndi:BPMNEdge id="E1" bpmnElement="Flow_1"><di:waypoint x="188" y="120"/><di:waypoint x="240" y="120"/></bpmndi:BPMNEdge>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>
```

DDN

```
view "Order" as bpmn.process@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
    element "Order received" as flow.start
        with
            id "Order received"
            position
                x 143
                y 93
            pinned true
    element "Check stock" as flow.process
        with
            id "Check stock"
            description "User task. Look at the shelf"
            position
                x 240
                y 80
            size
                width 100
                height 80
            pinned true
    element "In stock?" as flow.gateway
        with
            id "In stock?"
            metadata
                x_gateway
                    type "exclusive"
            position
                x 376
                y 80
            pinned true
    element "Ship" as flow.process
        with
            id "Ship"
            description "Service task"
            position
                x 500
                y 80
            size
                width 100
                height 80
            pinned true
    element "Done" as flow.end
        with
            id "Done"
            position
                x 653
                y 93
            pinned true
    element "Backorder" as flow.end
        with
            id "Backorder"
            metadata
                x_event
                    type "message"
            position
                x 393
                y 213
            pinned true
    connect "Order received" to "Check stock" as uml.flow
    connect "Check stock" to "In stock?" as uml.flow
    connect "In stock?" to "Ship" as uml.flow : "yes"
        with
            description "Condition: ${stock>0}"
    connect "In stock?" to "Backorder" as uml.flow : "no"
        with
            qualifiers
                source
                    mark "slash"
    connect "Ship" to "Done" as uml.flow
```

## Gateways

BPMN 2.0 XML

```
<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="d" targetNamespace="t">
  <process id="P" name="Gateways">
    <startEvent id="s"/>
    <exclusiveGateway id="x1" name="Approved?" default="fx_no"/>
    <task id="a" name="Pay"/>
    <task id="b" name="Reject"/>
    <exclusiveGateway id="x2" name="Merge"/>
    <parallelGateway id="p1" name="Split"/>
    <task id="c" name="Left"/>
    <task id="d" name="Right"/>
    <parallelGateway id="p2" name="Join"/>
    <inclusiveGateway id="i1" name="Some"/>
    <task id="e" name="E1"/>
    <task id="f" name="E2"/>
    <inclusiveGateway id="i2"/>
    <complexGateway id="cx" name="Complex"><activationCondition>x</activationCondition></complexGateway>
    <eventBasedGateway id="eb" name="Race"/>
    <intermediateCatchEvent id="ec1" name="Reply"><messageEventDefinition/></intermediateCatchEvent>
    <intermediateCatchEvent id="ec2" name="Timeout"><timerEventDefinition/></intermediateCatchEvent>
    <exclusiveGateway id="pass" name="Useless"/>
    <exclusiveGateway id="lonely" name="Lonely"/>
    <endEvent id="end"/>
    <task id="g" name="G"/>
    <sequenceFlow id="fx_yes" name="yes" sourceRef="x1" targetRef="a"><conditionExpression>${ok}</conditionExpression></sequenceFlow>
    <sequenceFlow id="fx_no" name="no" sourceRef="x1" targetRef="b"/>
    <sequenceFlow id="f0" sourceRef="s" targetRef="x1"/>
    <sequenceFlow id="f1" sourceRef="a" targetRef="x2"/>
    <sequenceFlow id="f2" sourceRef="b" targetRef="x2"/>
    <sequenceFlow id="f3" sourceRef="x2" targetRef="p1"/>
    <sequenceFlow id="f4" sourceRef="p1" targetRef="c"/>
    <sequenceFlow id="f5" sourceRef="p1" targetRef="d"/>
    <sequenceFlow id="f6" sourceRef="c" targetRef="p2"/>
    <sequenceFlow id="f7" sourceRef="d" targetRef="p2"/>
    <sequenceFlow id="f8" sourceRef="p2" targetRef="i1"/>
    <sequenceFlow id="f9" sourceRef="i1" targetRef="e"><conditionExpression>a</conditionExpression></sequenceFlow>
    <sequenceFlow id="f10" sourceRef="i1" targetRef="f"/>
    <sequenceFlow id="f11" sourceRef="e" targetRef="i2"/>
    <sequenceFlow id="f12" sourceRef="f" targetRef="i2"/>
    <sequenceFlow id="f13" sourceRef="i2" targetRef="eb"/>
    <sequenceFlow id="f14" sourceRef="eb" targetRef="ec1"/>
    <sequenceFlow id="f15" sourceRef="eb" targetRef="ec2"/>
    <sequenceFlow id="f16" sourceRef="ec1" targetRef="pass"/>
    <sequenceFlow id="f17" sourceRef="pass" targetRef="end"/>
    <sequenceFlow id="f18" sourceRef="ec2" targetRef="end"/>
    <sequenceFlow id="f19" sourceRef="g" targetRef="lonely"/>
    <sequenceFlow id="f20" sourceRef="a" targetRef="ghost"/>
    <sequenceFlow id="f21" sourceRef="a" targetRef="a"/>
  </process>
</definitions>
```

DDN

```
view "Gateways" as bpmn.process@1
    element "s" as flow.start : " "
        with
            id "s"
    element "Approved?" as flow.gateway
        with
            id "Approved?"
            metadata
                x_gateway
                    type "exclusive"
    element "Pay" as flow.process
        with
            id "Pay"
    element "Reject" as flow.process
        with
            id "Reject"
    element "Merge" as flow.gateway
        with
            id "Merge"
            metadata
                x_gateway
                    type "exclusive"
    element "Split" as flow.gateway
        with
            id "Split"
            metadata
                x_gateway
                    type "parallel"
    element "Left" as flow.process
        with
            id "Left"
    element "Right" as flow.process
        with
            id "Right"
    element "Join" as flow.gateway
        with
            id "Join"
            metadata
                x_gateway
                    type "parallel"
    element "Some" as flow.gateway
        with
            id "Some"
            metadata
                x_gateway
                    type "inclusive"
    element "E1" as flow.process
        with
            id "E1"
    element "E2" as flow.process
        with
            id "E2"
    element "i2" as flow.gateway : " "
        with
            id "i2"
            metadata
                x_gateway
                    type "inclusive"
    element "Race" as flow.gateway
        with
            id "Race"
            metadata
                x_gateway
                    type "event_exclusive"
    element "Reply" as flow.intermediate
        with
            id "Reply"
            metadata
                x_event
                    type "message"
    element "Timeout" as flow.intermediate
        with
            id "Timeout"
            metadata
                x_event
                    type "timer"
    element "end" as flow.end : " "
        with
            id "end"
    element "G" as flow.process
        with
            id "G"
    connect "Approved?" to "Pay" as uml.flow : "yes"
        with
            description "Condition: ${ok}"
    connect "Approved?" to "Reject" as uml.flow : "no"
        with
            qualifiers
                source
                    mark "slash"
    connect "s" to "Approved?" as uml.flow
    connect "Pay" to "Merge" as uml.flow
    connect "Reject" to "Merge" as uml.flow
    connect "Merge" to "Split" as uml.flow
    connect "Split" to "Left" as uml.flow
    connect "Split" to "Right" as uml.flow
    connect "Left" to "Join" as uml.flow
    connect "Right" to "Join" as uml.flow
    connect "Join" to "Some" as uml.flow
    connect "Some" to "E1" as uml.flow : "a"
        with
            description "Condition: a"
    connect "Some" to "E2" as uml.flow
    connect "E1" to "i2" as uml.flow
    connect "E2" to "i2" as uml.flow
    connect "i2" to "Race" as uml.flow
    connect "Race" to "Reply" as uml.flow
    connect "Race" to "Timeout" as uml.flow
    connect "Reply" to "end" as uml.flow
    connect "Timeout" to "end" as uml.flow
```

## A collaboration with two pools

BPMN 2.0 XML

```
<?xml version="1.0" encoding="UTF-8"?>
<semantic:definitions xmlns:semantic="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" xmlns:signavio="http://www.signavio.com" id="sid-1" targetNamespace="http://www.signavio.com">
  <semantic:message id="msg_order" name="Purchase order"/>
  <semantic:collaboration id="Collab_1" name="Procurement">
    <semantic:participant id="P_buyer" name="Buyer" processRef="Proc_buyer"/>
    <semantic:participant id="P_supplier" name="Supplier" processRef="Proc_supplier"/>
    <semantic:participant id="P_bank" name="Bank (black box)"/>
    <semantic:messageFlow id="MF1" name="Order" sourceRef="Task_send" targetRef="Start_s" messageRef="msg_order"/>
    <semantic:messageFlow id="MF2" sourceRef="Task_ship" targetRef="Task_recv"/>
    <semantic:messageFlow id="MF3" name="Pay" sourceRef="Task_pay" targetRef="P_bank"/>
    <semantic:messageFlow id="MF4" sourceRef="Task_pay" targetRef="Task_pay2"/>
    <semantic:textAnnotation id="Ann_1"><semantic:text>Within 5 days</semantic:text></semantic:textAnnotation>
    <semantic:association id="As_1" sourceRef="Ann_1" targetRef="Task_send"/>
  </semantic:collaboration>
  <semantic:process id="Proc_buyer" name="Buyer process" isExecutable="false">
    <semantic:laneSet id="LS1">
      <semantic:lane id="Lane_req" name="Requester"><semantic:flowNodeRef>Start_b</semantic:flowNodeRef><semantic:flowNodeRef>Task_send</semantic:flowNodeRef></semantic:lane>
      <semantic:lane id="Lane_fin" name="Finance"><semantic:flowNodeRef>Task_recv</semantic:flowNodeRef><semantic:flowNodeRef>Task_pay</semantic:flowNodeRef><semantic:flowNodeRef>End_b</semantic:flowNodeRef></semantic:lane>
    </semantic:laneSet>
    <semantic:startEvent id="Start_b" name="Need"/>
    <semantic:task id="Task_send" name="Send order"/>
    <semantic:receiveTask id="Task_recv" name="Receive goods"/>
    <semantic:task id="Task_pay" name="Pay invoice"/>
    <semantic:endEvent id="End_b" name="Paid"/>
    <semantic:sequenceFlow id="SF1" sourceRef="Start_b" targetRef="Task_send"/>
    <semantic:sequenceFlow id="SF2" sourceRef="Task_send" targetRef="Task_recv"/>
    <semantic:sequenceFlow id="SF3" sourceRef="Task_recv" targetRef="Task_pay"/>
    <semantic:sequenceFlow id="SF4" sourceRef="Task_pay" targetRef="End_b"/>
  </semantic:process>
  <semantic:process id="Proc_supplier" name="Supplier process">
    <semantic:startEvent id="Start_s" name="Order arrives"><semantic:messageEventDefinition messageRef="msg_order"/></semantic:startEvent>
    <semantic:task id="Task_ship" name="Ship goods"/>
    <semantic:task id="Task_pay2" name="Book payment"/>
    <semantic:endEvent id="End_s"/>
    <semantic:sequenceFlow id="SF5" sourceRef="Start_s" targetRef="Task_ship"/>
    <semantic:sequenceFlow id="SF6" sourceRef="Task_ship" targetRef="Task_pay2"/>
    <semantic:sequenceFlow id="SF7" sourceRef="Task_pay2" targetRef="End_s"/>
  </semantic:process>
  <bpmndi:BPMNDiagram id="d1">
    <bpmndi:BPMNPlane id="pl1" bpmnElement="Collab_1">
      <bpmndi:BPMNShape id="sh_buyer" bpmnElement="P_buyer" isHorizontal="true"><dc:Bounds x="100" y="40" width="760" height="300"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="sh_lreq" bpmnElement="Lane_req" isHorizontal="true"><dc:Bounds x="130" y="40" width="730" height="150"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="sh_lfin" bpmnElement="Lane_fin" isHorizontal="true"><dc:Bounds x="130" y="190" width="730" height="150"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="sh_sup" bpmnElement="P_supplier" isHorizontal="true"><dc:Bounds x="100" y="400" width="760" height="160"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="sh_bank" bpmnElement="P_bank" isHorizontal="true"><dc:Bounds x="100" y="620" width="760" height="60"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s1" bpmnElement="Start_b"><dc:Bounds x="182" y="92" width="36" height="36"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s2" bpmnElement="Task_send"><dc:Bounds x="270" y="70" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s3" bpmnElement="Task_recv"><dc:Bounds x="430" y="210" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s4" bpmnElement="Task_pay"><dc:Bounds x="590" y="210" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s5" bpmnElement="End_b"><dc:Bounds x="752" y="232" width="36" height="36"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s6" bpmnElement="Start_s"><dc:Bounds x="182" y="452" width="36" height="36"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s7" bpmnElement="Task_ship"><dc:Bounds x="270" y="430" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s8" bpmnElement="Task_pay2"><dc:Bounds x="430" y="430" width="100" height="80"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s9" bpmnElement="End_s"><dc:Bounds x="592" y="452" width="36" height="36"/></bpmndi:BPMNShape>
      <bpmndi:BPMNShape id="s10" bpmnElement="Ann_1"><dc:Bounds x="400" y="10" width="100" height="30"/></bpmndi:BPMNShape>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</semantic:definitions>
```

DDN

```
view "Procurement" as bpmn.process@1
    with
        layout
            algorithm "manual"
            routing "orthogonal"
        regions
            item
                id "Buyer pool"
                name "Buyer"
                bounds
                    x 100
                    y 40
                    width 760
                    height 300
            item
                id "Requester lane"
                name "Requester"
                parent "Buyer pool"
                bounds
                    x 130
                    y 40
                    width 730
                    height 150
                members
                    item
                        id "Need"
                    item
                        id "Send order"
            item
                id "Finance lane"
                name "Finance"
                parent "Buyer pool"
                bounds
                    x 130
                    y 190
                    width 730
                    height 150
                members
                    item
                        id "Receive goods"
                    item
                        id "Pay invoice"
                    item
                        id "Paid"
            item
                id "Supplier pool"
                name "Supplier"
                bounds
                    x 100
                    y 400
                    width 760
                    height 160
                members
                    item
                        id "Order arrives"
                    item
                        id "Ship goods"
                    item
                        id "Book payment"
                    item
                        id "End_s"
            item
                id "Bank (black box) pool"
                name "Bank (black box)"
                title
                    side "top"
                bounds
                    x 100
                    y 620
                    width 760
                    height 60
                members
                    item
                        id "Bank (black box)"
    element "Need" as flow.start
        with
            id "Need"
            position
                x 173
                y 83
            pinned true
    element "Send order" as flow.process
        with
            id "Send order"
            position
                x 270
                y 70
            size
                width 100
                height 80
            pinned true
    element "Receive goods" as flow.process
        with
            id "Receive goods"
            description "Receive task"
            position
                x 430
                y 210
            size
                width 100
                height 80
            pinned true
    element "Pay invoice" as flow.process
        with
            id "Pay invoice"
            position
                x 590
                y 210
            size
                width 100
                height 80
            pinned true
    element "Paid" as flow.end
        with
            id "Paid"
            position
                x 743
                y 223
            pinned true
    element "Order arrives" as flow.start
        with
            id "Order arrives"
            description "Message: Purchase order"
            metadata
                x_event
                    type "message"
            position
                x 173
                y 443
            pinned true
    element "Ship goods" as flow.process
        with
            id "Ship goods"
            position
                x 270
                y 430
            size
                width 100
                height 80
            pinned true
    element "Book payment" as flow.process
        with
            id "Book payment"
            position
                x 430
                y 430
            size
                width 100
                height 80
            pinned true
    element "End_s" as flow.end : " "
        with
            id "End_s"
            position
                x 583
                y 443
            pinned true
    element "Within 5 days" as flow.annotation
        with
            id "Within 5 days"
            position
                x 400
                y 10
            size
                width 100
                height 30
            pinned true
    element "Bank (black box)" as flow.process
        with
            id "Bank (black box)"
            position
                x 100
                y 620
            size
                width 760
                height 60
            pinned true
    connect "Need" to "Send order" as uml.flow
    connect "Send order" to "Receive goods" as uml.flow
    connect "Receive goods" to "Pay invoice" as uml.flow
    connect "Pay invoice" to "Paid" as uml.flow
    connect "Order arrives" to "Ship goods" as uml.flow
    connect "Ship goods" to "Book payment" as uml.flow
    connect "Book payment" to "End_s" as uml.flow
    connect "Send order" to "Order arrives" as bpmn.messageflow : "Order"
    connect "Ship goods" to "Receive goods" as bpmn.messageflow
    connect "Pay invoice" to "Bank (black box)" as bpmn.messageflow : "Pay"
    connect "Pay invoice" to "Book payment" as bpmn.messageflow
    connect "Within 5 days" to "Send order" as bpmn.association
```

## Lanes

BPMN 2.0 XML

```
<?xml version="1.0"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" id="d">
 <bpmn:process id="P" name="Lanes only">
  <bpmn:laneSet id="ls"><bpmn:lane id="L1" name="Sales"><bpmn:flowNodeRef>s</bpmn:flowNodeRef><bpmn:childLaneSet id="cl"><bpmn:lane id="L1a" name="Inside"><bpmn:flowNodeRef>t1</bpmn:flowNodeRef></bpmn:lane><bpmn:lane id="L1b" name="Outside"><bpmn:flowNodeRef>t2</bpmn:flowNodeRef></bpmn:lane></bpmn:childLaneSet></bpmn:lane>
   <bpmn:lane id="L2" name="Ops"><bpmn:flowNodeRef>t3</bpmn:flowNodeRef><bpmn:flowNodeRef>e</bpmn:flowNodeRef></bpmn:lane><bpmn:lane id="L3" name="Empty"/></bpmn:laneSet>
  <bpmn:startEvent id="s"/><bpmn:task id="t1" name="One"/><bpmn:task id="t2" name="Two"/><bpmn:task id="t3" name="Three"/><bpmn:endEvent id="e"/>
  <bpmn:sequenceFlow id="f1" sourceRef="s" targetRef="t1"/><bpmn:sequenceFlow id="f2" sourceRef="t1" targetRef="t2"/><bpmn:sequenceFlow id="f3" sourceRef="t2" targetRef="t3"/><bpmn:sequenceFlow id="f4" sourceRef="t3" targetRef="e"/>
 </bpmn:process>
</bpmn:definitions>
```

DDN

```
view "Lanes only" as bpmn.process@1
    with
        regions
            item
                id "Lanes only pool"
                name "Lanes only"
            item
                id "Sales lane"
                name "Sales"
                parent "Lanes only pool"
                members
                    item
                        id "s"
            item
                id "Inside lane"
                name "Inside"
                parent "Sales lane"
                members
                    item
                        id "One"
            item
                id "Outside lane"
                name "Outside"
                parent "Sales lane"
                members
                    item
                        id "Two"
            item
                id "Ops lane"
                name "Ops"
                parent "Lanes only pool"
                members
                    item
                        id "Three"
                    item
                        id "e"
    element "s" as flow.start : " "
        with
            id "s"
    element "One" as flow.process
        with
            id "One"
    element "Two" as flow.process
        with
            id "Two"
    element "Three" as flow.process
        with
            id "Three"
    element "e" as flow.end : " "
        with
            id "e"
    connect "s" to "One" as uml.flow
    connect "One" to "Two" as uml.flow
    connect "Two" to "Three" as uml.flow
    connect "Three" to "e" as uml.flow
```

## Other formats DDN can read

- [Mermaid](DDN-guide-from-mermaid)

- [Graphviz DOT](DDN-guide-from-dot)

- [PlantUML](DDN-guide-from-plantuml)

- [Structurizr DSL](DDN-guide-from-structurizr)

- [GraphML](DDN-guide-from-graphml)

- [draw.io](DDN-guide-from-drawio)

All of them on one page: [Bring your diagrams with you](DDN-guide-bring-your-diagrams) .

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/from-bpmn.html). Current contract: `ddn-next-1`, utility API 1.0.

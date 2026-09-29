# Reference — Activity & process kinds

These kinds describe *doing*: activities, pipelines, jobs, runs, schedules — and the classic flowchart shapes (start, process, decision) that profiles like `flow.basic@1` dress up. Use them whenever the diagram tells a story in time: steps, hand-offs, branches, retries.

This page lists every **Activity** element kind in DDN — 90 of them. Each one shows its symbol, what it means, what extra information it accepts, and a tiny working example. New here? [Your first diagram](Guide-Your-first-diagram) is the gentle start; [Syntax summary](Ref-Syntax-summary) has the grammar. Want to place these by clicking instead of typing? [Designing visually](Guide-Designing-visually).

Related diagrams: [Flowcharts](Diagrams-Flowcharts) · [Flowcharts Decisions](Diagrams-Flowcharts-Decisions) · [Data flow](Diagrams-Data-flow) · [Architecture](Diagrams-Architecture). The relation kinds these elements connect with: [all relation families](Ref-Relations-Home).

**On this page:**

- [Activity / transformation (`activity`)](#activity-/-transformation-activity)
- [Pipeline / workflow (`pipeline`)](#pipeline-/-workflow-pipeline)
- [Job definition (`job`)](#job-definition-job)
- [Run / execution instance (`run`)](#run-/-execution-instance-run)
- [Schedule / timer (`schedule`)](#schedule-/-timer-schedule)
- [Application / data service (`application`)](#application-/-data-service-application)
- [Query / read operation (`query_operation`)](#query-/-read-operation-query_operation)
- [Write / mutation operation (`write_operation`)](#write-/-mutation-operation-write_operation)
- [Checkpoint / progress marker (`checkpoint`)](#checkpoint-/-progress-marker-checkpoint)
- [Validation / test execution (`test`)](#validation-/-test-execution-test)
- [Manual data-handling activity (`manual_activity`)](#manual-data-handling-activity-manual_activity)
- [Decision / routing activity (`gateway`)](#decision-/-routing-activity-gateway)
- [Start (`flow.start`)](#start-flowstart)
- [End (`flow.end`)](#end-flowend)
- [Process (`flow.process`)](#process-flowprocess)
- [Decision (`flow.decision`)](#decision-flowdecision)
- [Input / output (`flow.io`)](#input-/-output-flowio)
- [Document (`flow.document`)](#document-flowdocument)
- [Predefined process (`flow.subprocess`)](#predefined-process-flowsubprocess)
- [Activity / task (`analysis.task`)](#activity-/-task-analysistask)
- [Connector (`flow.connector`)](#connector-flowconnector)
- [Offpage (`flow.offpage`)](#offpage-flowoffpage)
- [Annotation (`flow.annotation`)](#annotation-flowannotation)
- [Storage (`flow.storage`)](#storage-flowstorage)
- [Fork / join (`flow.forkjoin`)](#fork-/-join-flowforkjoin)
- [Merge (`flow.merge`)](#merge-flowmerge)
- [Send signal (`flow.sendsignal`)](#send-signal-flowsendsignal)
- [Accept signal (`flow.acceptsignal`)](#accept-signal-flowacceptsignal)
- [Time event (`flow.timeevent`)](#time-event-flowtimeevent)
- [Flow final (`flow.flowfinal`)](#flow-final-flowflowfinal)
- [System (`c4.system`)](#system-c4system)
- [Container (app/service) (`c4.container`)](#container-app/service-c4container)
- [Function (`epk.function`)](#function-epkfunction)
- [Gateway (`flow.gateway`)](#gateway-flowgateway)
- [Intermediate event (`flow.intermediate`)](#intermediate-event-flowintermediate)
- [Group (`flow.group`)](#group-flowgroup)
- [Choreography task (`flow.choreotask`)](#choreography-task-flowchoreotask)
- [Conversation (`flow.conversation`)](#conversation-flowconversation)
- [Sub-conversation (`flow.subconversation`)](#sub-conversation-flowsubconversation)
- [Call conversation (`flow.callconversation`)](#call-conversation-flowcallconversation)
- [Case stage (`cmmn.stage`)](#case-stage-cmmnstage)
- [Case milestone (`cmmn.milestone`)](#case-milestone-cmmnmilestone)
- [Case sentry (`cmmn.sentry`)](#case-sentry-cmmnsentry)
- [Case plan model (`cmmn.caseplan`)](#case-plan-model-cmmncaseplan)
- [Task (`cmmn.task`)](#task-cmmntask)
- [Human task (`cmmn.humantask`)](#human-task-cmmnhumantask)
- [Process task (`cmmn.processtask`)](#process-task-cmmnprocesstask)
- [Decision task (`cmmn.decisiontask`)](#decision-task-cmmndecisiontask)
- [Timer event listener (`cmmn.timerevent`)](#timer-event-listener-cmmntimerevent)
- [User event listener (`cmmn.userevent`)](#user-event-listener-cmmnuserevent)
- [Case file item (`cmmn.casefile`)](#case-file-item-cmmncasefile)
- [Logic gate (`tree.gate`)](#logic-gate-treegate)
- [Operational activity (`uaf.opactivity`)](#operational-activity-uafopactivity)
- [Service function (`uaf.servicefunction`)](#service-function-uafservicefunction)
- [System function (`uaf.systemfunction`)](#system-function-uafsystemfunction)
- [Resource function (`uaf.resourcefunction`)](#resource-function-uafresourcefunction)
- [Project (`uaf.project`)](#project-uafproject)
- [Project milestone (`uaf.projectmilestone`)](#project-milestone-uafprojectmilestone)
- [Work package (`uaf.workpackage`)](#work-package-uafworkpackage)
- [Manual input (`flow.manualinput`)](#manual-input-flowmanualinput)
- [Manual operation (`flow.manualop`)](#manual-operation-flowmanualop)
- [Preparation (`flow.preparation`)](#preparation-flowpreparation)
- [Display (`flow.display`)](#display-flowdisplay)
- [Delay (`flow.delay`)](#delay-flowdelay)
- [Loop start (`flow.loopstart`)](#loop-start-flowloopstart)
- [Loop end (`flow.loopend`)](#loop-end-flowloopend)
- [Merge (`flow.isomerge`)](#merge-flowisomerge)
- [Extract (`flow.isoextract`)](#extract-flowisoextract)
- [Card (`flow.card`)](#card-flowcard)
- [Collate (`flow.collate`)](#collate-flowcollate)
- [Sort (`flow.sort`)](#sort-flowsort)
- [Parallel mode (`flow.parallelmode`)](#parallel-mode-flowparallelmode)
- [Process link (`epk.processlink`)](#process-link-epkprocesslink)
- [Activity box (`idef0.activity`)](#activity-box-idef0activity)
- [Transition (`petri.transition`)](#transition-petritransition)
- [Process (`vsm.process`)](#process-vsmprocess)
- [Input (`sdl.input`)](#input-sdlinput)
- [Output (`sdl.output`)](#output-sdloutput)
- [Task (`sdl.task`)](#task-sdltask)
- [Save (`sdl.save`)](#save-sdlsave)
- [Create (`sdl.create`)](#create-sdlcreate)
- [Procedure (`sdl.procedure`)](#procedure-sdlprocedure)
- [Timer (`sdl.timer`)](#timer-sdltimer)
- [Timer set (`sdl.set`)](#timer-set-sdlset)
- [Timer reset (`sdl.reset`)](#timer-reset-sdlreset)
- [Function block (`fbd.block`)](#function-block-fbdblock)
- [Contact (`ladder.contact`)](#contact-laddercontact)
- [Coil (`ladder.coil`)](#coil-laddercoil)
- [Jump (`ladder.jump`)](#jump-ladderjump)
- [Return (`ladder.return`)](#return-ladderreturn)

---

### Activity / transformation (`activity`)

![The Activity / transformation symbol](assets/kinds/activity.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An action definition with explicit inputs and outputs.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Activity / transformation (activity) on its own, drawn by the default graph view.
data demo {
    object example "Activity / transformation" { kind: activity; }
}

view picture "Activity / transformation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Pipeline / workflow (`pipeline`)

![The Pipeline / workflow symbol](assets/kinds/pipeline.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A composed flow definition whose overview can expand into activities.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Pipeline / workflow (pipeline) on its own, drawn by the default graph view.
data demo {
    object example "Pipeline / workflow" { kind: pipeline; }
}

view picture "Pipeline / workflow" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Job definition (`job`)

![The Job definition symbol](assets/kinds/job.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A configured executable task independent of an individual run.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Job definition (job) on its own, drawn by the default graph view.
data demo {
    object example "Job definition" { kind: job; }
}

view picture "Job definition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Run / execution instance (`run`)

![The Run / execution instance symbol](assets/kinds/run.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An observed or planned execution of a job or activity.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Run / execution instance (run) on its own, drawn by the default graph view.
data demo {
    object example "Run / execution instance" { kind: run; }
}

view picture "Run / execution instance" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Schedule / timer (`schedule`)

![The Schedule / timer symbol](assets/kinds/schedule.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A time-based trigger definition and its time-zone semantics.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Schedule / timer (schedule) on its own, drawn by the default graph view.
data demo {
    object example "Schedule / timer" { kind: schedule; }
}

view picture "Schedule / timer" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Application / data service (`application`)

![The Application / data service symbol](assets/kinds/application.svg)

**What it looks like.** Drawn as a titled card in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A software component that produces, consumes or manages data.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Application / data service (application) on its own, drawn by the default graph view.
data demo {
    object example "Application / data service" { kind: application; }
}

view picture "Application / data service" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Query / read operation (`query_operation`)

![The Query / read operation symbol](assets/kinds/query_operation.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An operation that consumes a query interface and produces a result.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Query / read operation (query_operation) on its own, drawn by the default graph view.
data demo {
    object example "Query / read operation" { kind: query_operation; }
}

view picture "Query / read operation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Write / mutation operation (`write_operation`)

![The Write / mutation operation symbol](assets/kinds/write_operation.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An operation that changes data with declared atomicity and authority.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Write / mutation operation (write_operation) on its own, drawn by the default graph view.
data demo {
    object example "Write / mutation operation" { kind: write_operation; }
}

view picture "Write / mutation operation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Checkpoint / progress marker (`checkpoint`)

![The Checkpoint / progress marker symbol](assets/kinds/checkpoint.svg)

**What it looks like.** Drawn as a titled card in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** A recorded processing position; not automatically a data snapshot.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Checkpoint / progress marker (checkpoint) on its own, drawn by the default graph view.
data demo {
    object example "Checkpoint / progress marker" { kind: checkpoint; }
}

view picture "Checkpoint / progress marker" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Validation / test execution (`test`)

![The Validation / test execution symbol](assets/kinds/test.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An activity that checks specified assertions against defined inputs.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Validation / test execution (test) on its own, drawn by the default graph view.
data demo {
    object example "Validation / test execution" { kind: test; }
}

view picture "Validation / test execution" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Manual data-handling activity (`manual_activity`)

![The Manual data-handling activity symbol](assets/kinds/manual_activity.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An explicit human-operated collection, approval or correction step.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Manual data-handling activity (manual_activity) on its own, drawn by the default graph view.
data demo {
    object example "Manual data-handling activity" { kind: manual_activity; }
}

view picture "Manual data-handling activity" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision / routing activity (`gateway`)

![The Decision / routing activity symbol](assets/kinds/gateway.svg)

**What it looks like.** Drawn as a activity shape in the Activity family colour. Hand-drawn and neo styles redraw the same kind — style changes the look, never the meaning.

**What it represents.** An explicit conditional route or switch, with labeled branch conditions.

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision / routing activity (gateway) on its own, drawn by the default graph view.
data demo {
    object example "Decision / routing activity" { kind: gateway; }
}

view picture "Decision / routing activity" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Start (`flow.start`)

![The Start symbol](assets/kinds/flow-start.svg)

**What it looks like.** Drawn as a stadium-shaped pill. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Start — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Start (flow.start) on its own, drawn by the default graph view.
data demo {
    object example "Start" { kind: "flow.start"; }
}

view picture "Start" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### End (`flow.end`)

![The End symbol](assets/kinds/flow-end.svg)

**What it looks like.** Drawn as a stadium-shaped pill. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** End — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One End (flow.end) on its own, drawn by the default graph view.
data demo {
    object example "End" { kind: "flow.end"; }
}

view picture "End" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Process (`flow.process`)

![The Process symbol](assets/kinds/flow-process.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Process — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Process (flow.process) on its own, drawn by the default graph view.
data demo {
    object example "Process" { kind: "flow.process"; }
}

view picture "Process" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision (`flow.decision`)

![The Decision symbol](assets/kinds/flow-decision.svg)

**What it looks like.** Drawn as a diamond. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Decision — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision (flow.decision) on its own, drawn by the default graph view.
data demo {
    object example "Decision" { kind: "flow.decision"; }
}

view picture "Decision" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Input / output (`flow.io`)

![The Input / output symbol](assets/kinds/flow-io.svg)

**What it looks like.** Drawn as a slanted parallelogram. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Input / output — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Input / output (flow.io) on its own, drawn by the default graph view.
data demo {
    object example "Input / output" { kind: "flow.io"; }
}

view picture "Input / output" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Document (`flow.document`)

![The Document symbol](assets/kinds/flow-document.svg)

**What it looks like.** Drawn as a rectangle with a wavy bottom edge (a sheet of paper). The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Document — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Document (flow.document) on its own, drawn by the default graph view.
data demo {
    object example "Document" { kind: "flow.document"; }
}

view picture "Document" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Predefined process (`flow.subprocess`)

![The Predefined process symbol](assets/kinds/flow-subprocess.svg)

**What it looks like.** Drawn as a rectangle with double side bars. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Predefined process — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Predefined process (flow.subprocess) on its own, drawn by the default graph view.
data demo {
    object example "Predefined process" { kind: "flow.subprocess"; }
}

view picture "Predefined process" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Activity / task (`analysis.task`)

![The Activity / task symbol](assets/kinds/analysis-task.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Activity / task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Activity / task (analysis.task) on its own, drawn by the default graph view.
data demo {
    object example "Activity / task" { kind: "analysis.task"; }
}

view picture "Activity / task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Connector (`flow.connector`)

![The Connector symbol](assets/kinds/flow-connector.svg)

**What it looks like.** Drawn as a small circle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Connector — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Connector (flow.connector) on its own, drawn by the default graph view.
data demo {
    object example "Connector" { kind: "flow.connector"; }
}

view picture "Connector" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Offpage (`flow.offpage`)

![The Offpage symbol](assets/kinds/flow-offpage.svg)

**What it looks like.** Drawn as a pentagon that points off the page. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Offpage — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Offpage (flow.offpage) on its own, drawn by the default graph view.
data demo {
    object example "Offpage" { kind: "flow.offpage"; }
}

view picture "Offpage" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Annotation (`flow.annotation`)

![The Annotation symbol](assets/kinds/flow-annotation.svg)

**What it looks like.** Drawn as a square bracket that hugs the element it explains. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Annotation — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Annotation (flow.annotation) on its own, drawn by the default graph view.
data demo {
    object example "Annotation" { kind: "flow.annotation"; }
}

view picture "Annotation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Storage (`flow.storage`)

![The Storage symbol](assets/kinds/flow-storage.svg)

**What it looks like.** Drawn as a database cylinder. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Storage — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Storage (flow.storage) on its own, drawn by the default graph view.
data demo {
    object example "Storage" { kind: "flow.storage"; }
}

view picture "Storage" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Fork / join (`flow.forkjoin`)

![The Fork / join symbol](assets/kinds/flow-forkjoin.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Fork / join — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Fork / join (flow.forkjoin) on its own, drawn by the default graph view.
data demo {
    object example "Fork / join" { kind: "flow.forkjoin"; }
}

view picture "Fork / join" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Merge (`flow.merge`)

![The Merge symbol](assets/kinds/flow-merge.svg)

**What it looks like.** Drawn as a diamond. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Merge — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Merge (flow.merge) on its own, drawn by the default graph view.
data demo {
    object example "Merge" { kind: "flow.merge"; }
}

view picture "Merge" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Send signal (`flow.sendsignal`)

![The Send signal symbol](assets/kinds/flow-sendsignal.svg)

**What it looks like.** Drawn as a sendpent shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Send signal — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Send signal (flow.sendsignal) on its own, drawn by the default graph view.
data demo {
    object example "Send signal" { kind: "flow.sendsignal"; }
}

view picture "Send signal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Accept signal (`flow.acceptsignal`)

![The Accept signal symbol](assets/kinds/flow-acceptsignal.svg)

**What it looks like.** Drawn as a acceptpent shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Accept signal — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Accept signal (flow.acceptsignal) on its own, drawn by the default graph view.
data demo {
    object example "Accept signal" { kind: "flow.acceptsignal"; }
}

view picture "Accept signal" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Time event (`flow.timeevent`)

![The Time event symbol](assets/kinds/flow-timeevent.svg)

**What it looks like.** Drawn as a hourglass shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Time event — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Time event (flow.timeevent) on its own, drawn by the default graph view.
data demo {
    object example "Time event" { kind: "flow.timeevent"; }
}

view picture "Time event" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Flow final (`flow.flowfinal`)

![The Flow final symbol](assets/kinds/flow-flowfinal.svg)

**What it looks like.** Drawn as a flowfinal shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Flow final — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Flow final (flow.flowfinal) on its own, drawn by the default graph view.
data demo {
    object example "Flow final" { kind: "flow.flowfinal"; }
}

view picture "Flow final" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### System (`c4.system`)

![The System symbol](assets/kinds/c4-system.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** System — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `c4.context@1`, `c4.container@1`, `c4.component@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One System (c4.system) on its own, drawn by the default graph view.
data demo {
    object example "System" { kind: "c4.system"; }
}

view picture "System" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Container (app/service) (`c4.container`)

![The Container (app/service) symbol](assets/kinds/c4-container.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Container (app/service) — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `c4.context@1`, `c4.container@1`, `c4.component@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Container (app/service) (c4.container) on its own, drawn by the default graph view.
data demo {
    object example "Container (app/service)" { kind: "c4.container"; }
}

view picture "Container (app/service)" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Function (`epk.function`)

![The Function symbol](assets/kinds/epk-function.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Function — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Function (epk.function) on its own, drawn by the default graph view.
data demo {
    object example "Function" { kind: "epk.function"; }
}

view picture "Function" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Gateway (`flow.gateway`)

![The Gateway symbol](assets/kinds/flow-gateway.svg)

**What it looks like.** Drawn as a diamond. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Gateway — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Gateway (flow.gateway) on its own, drawn by the default graph view.
data demo {
    object example "Gateway" { kind: "flow.gateway"; }
}

view picture "Gateway" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Intermediate event (`flow.intermediate`)

![The Intermediate event symbol](assets/kinds/flow-intermediate.svg)

**What it looks like.** Drawn as a intermediate shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Intermediate event — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Intermediate event (flow.intermediate) on its own, drawn by the default graph view.
data demo {
    object example "Intermediate event" { kind: "flow.intermediate"; }
}

view picture "Intermediate event" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Group (`flow.group`)

![The Group symbol](assets/kinds/flow-group.svg)

**What it looks like.** Drawn as a groupbox shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Group — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Group (flow.group) on its own, drawn by the default graph view.
data demo {
    object example "Group" { kind: "flow.group"; }
}

view picture "Group" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Choreography task (`flow.choreotask`)

![The Choreography task symbol](assets/kinds/flow-choreotask.svg)

**What it looks like.** Drawn as a choreotask shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Choreography task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Choreography task (flow.choreotask) on its own, drawn by the default graph view.
data demo {
    object example "Choreography task" { kind: "flow.choreotask"; }
}

view picture "Choreography task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Conversation (`flow.conversation`)

![The Conversation symbol](assets/kinds/flow-conversation.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Conversation — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Conversation (flow.conversation) on its own, drawn by the default graph view.
data demo {
    object example "Conversation" { kind: "flow.conversation"; }
}

view picture "Conversation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Sub-conversation (`flow.subconversation`)

![The Sub-conversation symbol](assets/kinds/flow-subconversation.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Sub-conversation — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Sub-conversation (flow.subconversation) on its own, drawn by the default graph view.
data demo {
    object example "Sub-conversation" { kind: "flow.subconversation"; }
}

view picture "Sub-conversation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Call conversation (`flow.callconversation`)

![The Call conversation symbol](assets/kinds/flow-callconversation.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Call conversation — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Call conversation (flow.callconversation) on its own, drawn by the default graph view.
data demo {
    object example "Call conversation" { kind: "flow.callconversation"; }
}

view picture "Call conversation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Case stage (`cmmn.stage`)

![The Case stage symbol](assets/kinds/cmmn-stage.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Case stage — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Case stage (cmmn.stage) on its own, drawn by the default graph view.
data demo {
    object example "Case stage" { kind: "cmmn.stage"; }
}

view picture "Case stage" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Case milestone (`cmmn.milestone`)

![The Case milestone symbol](assets/kinds/cmmn-milestone.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Case milestone — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Case milestone (cmmn.milestone) on its own, drawn by the default graph view.
data demo {
    object example "Case milestone" { kind: "cmmn.milestone"; }
}

view picture "Case milestone" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Case sentry (`cmmn.sentry`)

![The Case sentry symbol](assets/kinds/cmmn-sentry.svg)

**What it looks like.** Drawn as a diamond. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Case sentry — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Case sentry (cmmn.sentry) on its own, drawn by the default graph view.
data demo {
    object example "Case sentry" { kind: "cmmn.sentry"; }
}

view picture "Case sentry" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Case plan model (`cmmn.caseplan`)

![The Case plan model symbol](assets/kinds/cmmn-caseplan.svg)

**What it looks like.** Drawn as a caseplan shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Case plan model — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Case plan model (cmmn.caseplan) on its own, drawn by the default graph view.
data demo {
    object example "Case plan model" { kind: "cmmn.caseplan"; }
}

view picture "Case plan model" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Task (`cmmn.task`)

![The Task symbol](assets/kinds/cmmn-task.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Task (cmmn.task) on its own, drawn by the default graph view.
data demo {
    object example "Task" { kind: "cmmn.task"; }
}

view picture "Task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Human task (`cmmn.humantask`)

![The Human task symbol](assets/kinds/cmmn-humantask.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Human task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Human task (cmmn.humantask) on its own, drawn by the default graph view.
data demo {
    object example "Human task" { kind: "cmmn.humantask"; }
}

view picture "Human task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Process task (`cmmn.processtask`)

![The Process task symbol](assets/kinds/cmmn-processtask.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Process task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Process task (cmmn.processtask) on its own, drawn by the default graph view.
data demo {
    object example "Process task" { kind: "cmmn.processtask"; }
}

view picture "Process task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Decision task (`cmmn.decisiontask`)

![The Decision task symbol](assets/kinds/cmmn-decisiontask.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Decision task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Decision task (cmmn.decisiontask) on its own, drawn by the default graph view.
data demo {
    object example "Decision task" { kind: "cmmn.decisiontask"; }
}

view picture "Decision task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Timer event listener (`cmmn.timerevent`)

![The Timer event listener symbol](assets/kinds/cmmn-timerevent.svg)

**What it looks like.** Drawn as a hourglass shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Timer event listener — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Timer event listener (cmmn.timerevent) on its own, drawn by the default graph view.
data demo {
    object example "Timer event listener" { kind: "cmmn.timerevent"; }
}

view picture "Timer event listener" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### User event listener (`cmmn.userevent`)

![The User event listener symbol](assets/kinds/cmmn-userevent.svg)

**What it looks like.** Drawn as a userevent shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** User event listener — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One User event listener (cmmn.userevent) on its own, drawn by the default graph view.
data demo {
    object example "User event listener" { kind: "cmmn.userevent"; }
}

view picture "User event listener" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Case file item (`cmmn.casefile`)

![The Case file item symbol](assets/kinds/cmmn-casefile.svg)

**What it looks like.** Drawn as a dataobject shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Case file item — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `cmmn.basic@1`, `cmmn.complete@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Case file item (cmmn.casefile) on its own, drawn by the default graph view.
data demo {
    object example "Case file item" { kind: "cmmn.casefile"; }
}

view picture "Case file item" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Logic gate (`tree.gate`)

![The Logic gate symbol](assets/kinds/tree-gate.svg)

**What it looks like.** Drawn as a diamond. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Logic gate — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Logic gate (tree.gate) on its own, drawn by the default graph view.
data demo {
    object example "Logic gate" { kind: "tree.gate"; }
}

view picture "Logic gate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Operational activity (`uaf.opactivity`)

![The Operational activity symbol](assets/kinds/uaf-opactivity.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Operational activity — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Operational activity (uaf.opactivity) on its own, drawn by the default graph view.
data demo {
    object example "Operational activity" { kind: "uaf.opactivity"; }
}

view picture "Operational activity" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Service function (`uaf.servicefunction`)

![The Service function symbol](assets/kinds/uaf-servicefunction.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Service function — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Service function (uaf.servicefunction) on its own, drawn by the default graph view.
data demo {
    object example "Service function" { kind: "uaf.servicefunction"; }
}

view picture "Service function" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### System function (`uaf.systemfunction`)

![The System function symbol](assets/kinds/uaf-systemfunction.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** System function — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One System function (uaf.systemfunction) on its own, drawn by the default graph view.
data demo {
    object example "System function" { kind: "uaf.systemfunction"; }
}

view picture "System function" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Resource function (`uaf.resourcefunction`)

![The Resource function symbol](assets/kinds/uaf-resourcefunction.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Resource function — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Resource function (uaf.resourcefunction) on its own, drawn by the default graph view.
data demo {
    object example "Resource function" { kind: "uaf.resourcefunction"; }
}

view picture "Resource function" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Project (`uaf.project`)

![The Project symbol](assets/kinds/uaf-project.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Project — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Project (uaf.project) on its own, drawn by the default graph view.
data demo {
    object example "Project" { kind: "uaf.project"; }
}

view picture "Project" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Project milestone (`uaf.projectmilestone`)

![The Project milestone symbol](assets/kinds/uaf-projectmilestone.svg)

**What it looks like.** Drawn as a rounded rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Project milestone — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Project milestone (uaf.projectmilestone) on its own, drawn by the default graph view.
data demo {
    object example "Project milestone" { kind: "uaf.projectmilestone"; }
}

view picture "Project milestone" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Work package (`uaf.workpackage`)

![The Work package symbol](assets/kinds/uaf-workpackage.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Work package — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `uaf.strategic@1`, `uaf.operational@1`, `uaf.services@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Work package (uaf.workpackage) on its own, drawn by the default graph view.
data demo {
    object example "Work package" { kind: "uaf.workpackage"; }
}

view picture "Work package" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Manual input (`flow.manualinput`)

![The Manual input symbol](assets/kinds/flow-manualinput.svg)

**What it looks like.** Drawn as a manualinput shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Manual input — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Manual input (flow.manualinput) on its own, drawn by the default graph view.
data demo {
    object example "Manual input" { kind: "flow.manualinput"; }
}

view picture "Manual input" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Manual operation (`flow.manualop`)

![The Manual operation symbol](assets/kinds/flow-manualop.svg)

**What it looks like.** Drawn as a manualop shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Manual operation — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Manual operation (flow.manualop) on its own, drawn by the default graph view.
data demo {
    object example "Manual operation" { kind: "flow.manualop"; }
}

view picture "Manual operation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Preparation (`flow.preparation`)

![The Preparation symbol](assets/kinds/flow-preparation.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Preparation — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Preparation (flow.preparation) on its own, drawn by the default graph view.
data demo {
    object example "Preparation" { kind: "flow.preparation"; }
}

view picture "Preparation" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Display (`flow.display`)

![The Display symbol](assets/kinds/flow-display.svg)

**What it looks like.** Drawn as a display shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Display — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Display (flow.display) on its own, drawn by the default graph view.
data demo {
    object example "Display" { kind: "flow.display"; }
}

view picture "Display" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Delay (`flow.delay`)

![The Delay symbol](assets/kinds/flow-delay.svg)

**What it looks like.** Drawn as a delay shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Delay — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Delay (flow.delay) on its own, drawn by the default graph view.
data demo {
    object example "Delay" { kind: "flow.delay"; }
}

view picture "Delay" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Loop start (`flow.loopstart`)

![The Loop start symbol](assets/kinds/flow-loopstart.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Loop start — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Loop start (flow.loopstart) on its own, drawn by the default graph view.
data demo {
    object example "Loop start" { kind: "flow.loopstart"; }
}

view picture "Loop start" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Loop end (`flow.loopend`)

![The Loop end symbol](assets/kinds/flow-loopend.svg)

**What it looks like.** Drawn as a hexagon. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Loop end — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Loop end (flow.loopend) on its own, drawn by the default graph view.
data demo {
    object example "Loop end" { kind: "flow.loopend"; }
}

view picture "Loop end" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Merge (`flow.isomerge`)

![The Merge symbol](assets/kinds/flow-isomerge.svg)

**What it looks like.** Drawn as a triangledown shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Merge — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Merge (flow.isomerge) on its own, drawn by the default graph view.
data demo {
    object example "Merge" { kind: "flow.isomerge"; }
}

view picture "Merge" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Extract (`flow.isoextract`)

![The Extract symbol](assets/kinds/flow-isoextract.svg)

**What it looks like.** Drawn as a triangleup shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Extract — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Extract (flow.isoextract) on its own, drawn by the default graph view.
data demo {
    object example "Extract" { kind: "flow.isoextract"; }
}

view picture "Extract" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Card (`flow.card`)

![The Card symbol](assets/kinds/flow-card.svg)

**What it looks like.** Drawn as a card shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Card — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Card (flow.card) on its own, drawn by the default graph view.
data demo {
    object example "Card" { kind: "flow.card"; }
}

view picture "Card" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Collate (`flow.collate`)

![The Collate symbol](assets/kinds/flow-collate.svg)

**What it looks like.** Drawn as a xellipse shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Collate — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Collate (flow.collate) on its own, drawn by the default graph view.
data demo {
    object example "Collate" { kind: "flow.collate"; }
}

view picture "Collate" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Sort (`flow.sort`)

![The Sort symbol](assets/kinds/flow-sort.svg)

**What it looks like.** Drawn as a barellipse shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Sort — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Sort (flow.sort) on its own, drawn by the default graph view.
data demo {
    object example "Sort" { kind: "flow.sort"; }
}

view picture "Sort" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Parallel mode (`flow.parallelmode`)

![The Parallel mode symbol](assets/kinds/flow-parallelmode.svg)

**What it looks like.** Drawn as a parallelmode shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Parallel mode — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `flow.basic@1`, `flow.documented@2`, `flow.iso5807@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Parallel mode (flow.parallelmode) on its own, drawn by the default graph view.
data demo {
    object example "Parallel mode" { kind: "flow.parallelmode"; }
}

view picture "Parallel mode" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Process link (`epk.processlink`)

![The Process link symbol](assets/kinds/epk-processlink.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Process link — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture).

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Process link (epk.processlink) on its own, drawn by the default graph view.
data demo {
    object example "Process link" { kind: "epk.processlink"; }
}

view picture "Process link" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Activity box (`idef0.activity`)

![The Activity box symbol](assets/kinds/idef0-activity.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Activity box — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `idef0.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Activity box (idef0.activity) on its own, drawn by the default graph view.
data demo {
    object example "Activity box" { kind: "idef0.activity"; }
}

view picture "Activity box" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Transition (`petri.transition`)

![The Transition symbol](assets/kinds/petri-transition.svg)

**What it looks like.** Drawn as a forkbar shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Transition — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `petri.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Transition (petri.transition) on its own, drawn by the default graph view.
data demo {
    object example "Transition" { kind: "petri.transition"; }
}

view picture "Transition" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Process (`vsm.process`)

![The Process symbol](assets/kinds/vsm-process.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Process — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `vsm.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Process (vsm.process) on its own, drawn by the default graph view.
data demo {
    object example "Process" { kind: "vsm.process"; }
}

view picture "Process" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Input (`sdl.input`)

![The Input symbol](assets/kinds/sdl-input.svg)

**What it looks like.** Drawn as a acceptpent shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Input — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Input (sdl.input) on its own, drawn by the default graph view.
data demo {
    object example "Input" { kind: "sdl.input"; }
}

view picture "Input" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Output (`sdl.output`)

![The Output symbol](assets/kinds/sdl-output.svg)

**What it looks like.** Drawn as a sendpent shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Output — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Output (sdl.output) on its own, drawn by the default graph view.
data demo {
    object example "Output" { kind: "sdl.output"; }
}

view picture "Output" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Task (`sdl.task`)

![The Task symbol](assets/kinds/sdl-task.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Task — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Task (sdl.task) on its own, drawn by the default graph view.
data demo {
    object example "Task" { kind: "sdl.task"; }
}

view picture "Task" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Save (`sdl.save`)

![The Save symbol](assets/kinds/sdl-save.svg)

**What it looks like.** Drawn as a tag shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Save — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Save (sdl.save) on its own, drawn by the default graph view.
data demo {
    object example "Save" { kind: "sdl.save"; }
}

view picture "Save" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Create (`sdl.create`)

![The Create symbol](assets/kinds/sdl-create.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Create — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Create (sdl.create) on its own, drawn by the default graph view.
data demo {
    object example "Create" { kind: "sdl.create"; }
}

view picture "Create" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Procedure (`sdl.procedure`)

![The Procedure symbol](assets/kinds/sdl-procedure.svg)

**What it looks like.** Drawn as a rectangle with double side bars. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Procedure — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Procedure (sdl.procedure) on its own, drawn by the default graph view.
data demo {
    object example "Procedure" { kind: "sdl.procedure"; }
}

view picture "Procedure" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Timer (`sdl.timer`)

![The Timer symbol](assets/kinds/sdl-timer.svg)

**What it looks like.** Drawn as a hourglass shape. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Timer — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Timer (sdl.timer) on its own, drawn by the default graph view.
data demo {
    object example "Timer" { kind: "sdl.timer"; }
}

view picture "Timer" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Timer set (`sdl.set`)

![The Timer set symbol](assets/kinds/sdl-set.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Timer set — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Timer set (sdl.set) on its own, drawn by the default graph view.
data demo {
    object example "Timer set" { kind: "sdl.set"; }
}

view picture "Timer set" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Timer reset (`sdl.reset`)

![The Timer reset symbol](assets/kinds/sdl-reset.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Timer reset — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `sdl.basic@1`, `sdl.process@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Timer reset (sdl.reset) on its own, drawn by the default graph view.
data demo {
    object example "Timer reset" { kind: "sdl.reset"; }
}

view picture "Timer reset" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Function block (`fbd.block`)

![The Function block symbol](assets/kinds/fbd-block.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Function block — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `fbd.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Function block (fbd.block) on its own, drawn by the default graph view.
data demo {
    object example "Function block" { kind: "fbd.block"; }
}

view picture "Function block" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Contact (`ladder.contact`)

![The Contact symbol](assets/kinds/ladder-contact.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Contact — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `ladder.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Contact (ladder.contact) on its own, drawn by the default graph view.
data demo {
    object example "Contact" { kind: "ladder.contact"; }
}

view picture "Contact" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Coil (`ladder.coil`)

![The Coil symbol](assets/kinds/ladder-coil.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Coil — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `ladder.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Coil (ladder.coil) on its own, drawn by the default graph view.
data demo {
    object example "Coil" { kind: "ladder.coil"; }
}

view picture "Coil" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Jump (`ladder.jump`)

![The Jump symbol](assets/kinds/ladder-jump.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Jump — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `ladder.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Jump (ladder.jump) on its own, drawn by the default graph view.
data demo {
    object example "Jump" { kind: "ladder.jump"; }
}

view picture "Jump" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

### Return (`ladder.return`)

![The Return symbol](assets/kinds/ladder-return.svg)

**What it looks like.** Drawn as a rectangle. The exact look comes from the diagram profile — hand-drawn and neo styles redraw the same kind, they never change what it *is*.

**What it represents.** Return — a activity kind..

**Where it shows up.** diagram pages: [Flowcharts](Diagrams-Flowcharts), [Flowcharts Decisions](Diagrams-Flowcharts-Decisions), [Data flow](Diagrams-Data-flow), [Architecture](Diagrams-Architecture); profiles such as `ladder.basic@1`.

**What you can add.** Everything optional: `description`, `parameters`, `owner`, `maturity`, and on relations between them the control verbs ([control relations](Ref-Relations-Control)).

**Example.** Paste it into the [tool’s source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.ref.kinds";

// One Return (ladder.return) on its own, drawn by the default graph view.
data demo {
    object example "Return" { kind: "ladder.return"; }
}

view picture "Return" {
    data: [@demo];
    publication { size: content; }
    legend: off;
    title: off;
    footer: off;
}
```

---

*Applies to DDN 0.7.0. Every example on this page passes the tool’s own check and render steps. Something unclear? [Open an issue](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/issues).*

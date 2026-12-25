[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# runlin.record@1

Run lineage record (initial pack): a record of the jobs an author lists, the runs of those jobs, the datasets each run read and wrote, and the run events, as the author wrote them. A header band holds the name of the record, the namespace as written and a note. Each job has a section: the job box, and under it one row for each run of that job: the datasets the run read on the left, arrows into the run box (the run label, a state chip, the start and end as written), and arrows out to the datasets the run wrote on the right. Runs that name no job stand in the section Runs without a job; datasets named by no run are listed under Datasets not used; the events are listed in a table. A caption gives the counts. The record only writes down what the author wrote: it never schedules, runs or captures anything, never reads a real system, never checks that a run really read or wrote what is listed and never claims that the record is complete.

graph projection Run lineage

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-runlin-record-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are runlin_record (text: the name of the record exactly as written; required), runlin_namespace (text: where the job names live, as written; optional) and runlin_note (text; optional). All three are prefixed so that they cannot be mistaken for another profile's options. An element is an object with x_runlin.kind dataset, job, run or event. A dataset is drawn as a box and numbered D1, D2, D3 in the order written: its title is the dataset as written, x_runlin.id and x_runlin.note are text as written. A job is drawn as a section and numbered J1, J2, J3: its title is the job as written, x_runlin.id and x_runlin.note are text as written. A run is drawn as a row of its job and numbered R1, R2, R3 in the order written: its title is the run label as written (for example a run id), x_runlin.id is text as written, x_runlin.job is text matched to a job title or id, x_runlin.state is one of the fixed lowercase words running, completed, failed, aborted and unknown (missing means unknown), x_runlin.started and x_runlin.ended are text as written and never read as dates, x_runlin.inputs and x_runlin.outputs are lists separated by semicolons matched to dataset titles or ids, and x_runlin.note is text as written. An event is a row of the events table and numbered E1, E2, E3: its title is what happened as written, x_runlin.run is text matched to a run title or id, x_runlin.type is one of the fixed lowercase words start, running, complete, fail, abort and other (missing means other), x_runlin.time is text as written and never read as a time, and x_runlin.note is text as written. Two texts are matched when they are equal ignoring capital letters and spaces at both ends; a job, run or dataset text matches the title or the id of an element, and the first element in the order written with that title or id is the match. Written order is kept inside each kind. For each job in the order written the section shows the job box (the number, the title, the id and the note), and one row for each run of that job in the order written; a job with no runs shows the words no runs written. Each run row shows, from left to right, one dataset box for each matched input in the order written (a dataset used by several runs is drawn once for each use), an arrow from each input box into the run box, the run box (the number, the run label, the id, a chip with the state, started and ended as written, the note), an arrow from the run box to each output box, and one dataset box for each matched output in the order written. An input or output that matches no dataset is drawn as the text as written in a box with a dashed outline. Runs that name no job or whose job matches none stand under the heading Runs without a job in the order written, each with the job text as written. Datasets named by no input or output of any run are listed under the heading Datasets not used. The events are listed in a table (columns No., Run, Type, Time, Event) in the order written: the Run column shows the number and label of the matched run, or the text as written when nothing matches; the type is a chip. Arrows are straight lines with filled arrowheads. The only derived values are the matches, the numbers J, R, D and E and the caption j jobs, r runs, d datasets, e events: then one count for each run state in the order running, completed, failed, aborted, unknown, written as the word and the count (zero counts are left out). Every authored text is drawn; nothing is cut. An element with no kind or an unknown kind is listed under a last heading. No success rate, no duration and no completeness claim is calculated. Not in version 1: an OpenLineage import or export or facets (the catalogue's adapter is out of scope for this version; the words job, run, dataset and the event types start, complete, fail and abort only follow the same ideas), column-level lineage, schedules, parent runs, run durations or timing arithmetic, data quality results, capture from real systems.

- DDN-RUNLIN-RECORD: no runlin_record is a warning while drafting and an error in a review. DDN-RUNLIN-KIND: an unknown kind is an error; a missing kind is a warning while drafting and an error in a review. DDN-RUNLIN-STATE (error): a state that is not one of running, completed, failed, aborted, unknown. DDN-RUNLIN-TYPE (error): an event type that is not one of start, running, complete, fail, abort, other. DDN-RUNLIN-JOB (warning): a run that names no job, or whose job matches no job. DDN-RUNLIN-DATASET (warning): an input or output that matches no dataset. DDN-RUNLIN-RUN (warning): an event that names no run, or whose run matches no run. DDN-RUNLIN-EVENTSTATE (warning): a run whose state is completed but that has a fail or abort event, or whose state is failed but that has a complete event (state and events disagree; reported once for each run). DDN-RUNLIN-UNUSED (warning): a dataset named by no run. DDN-RUNLIN-NOIO (warning): a run with no inputs and no outputs. DDN-RUNLIN-DUPLICATE (warning): two jobs, two datasets or two runs with the same title ignoring capital letters and spaces at both ends. DDN-RUNLIN-EMPTY (warning): no job. No diagnostic is made about the number of runs, about failures or about timing.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "runlin.record@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the record in the view as runlin_record, where the job names live as runlin_namespace (and runlin_note if it applies); create one object for each job, dataset, run and event in the order you want them shown, with kind (dataset, job, run or event); for a run write job, state (running, completed, failed, aborted or unknown), started, ended, inputs and outputs (lists separated by semicolons); for an event write run, type (start, running, complete, fail, abort or other) and time.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- OpenLineage import or export and facets

- column-level lineage

- schedules

- parent runs

- run durations or timing arithmetic

- data quality results

- capture from real systems

- any claim that the record is complete

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/runlin-record-1.html). Current contract: `ddn-next-1`, utility API 1.0.

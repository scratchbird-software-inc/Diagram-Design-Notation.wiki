# DDNA — the automation layer, in one page

**DDNA (DDN with Automation)** is a second, separate proposed open standard that attaches *automation* — traces, expression references, executable attributes — to DDN models. DDN says what things are and how they connect; DDNA says what they *do*. DDN is complete without it and never requires it.

**Status: pre-1.0 draft; implementation updated October 14, 2026.** Chapters 01–15, the appendix and family drafts live in the [repository](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/tree/main/ddna). The open tool supports companions, rule editing, bounded trace generation and replay. Written draft requirements are not claims that every engine is installed. See [the workspace guide](Guide-Unified-workspace).

## The architecture in four rules

1. **The DDN file is the identity basis.** Every identity a DDNA file references is *defined in a DDN file*; DDNA files never invent base identities. One DDNA file may serve several DDN files, and then the combined identity space must be unique (collisions are a validation error, so a bare `@id` is never ambiguous).
2. **Both directions are declared.** A DDN file declares its associated DDNA expansion file(s); the DDNA file declares the base(s) it requires. The mechanism is DDN's own cross-file machinery: **architecture containers** (`architecture id { files: […]; }`), module-qualified references (`@module.id.path`), and **`x_link`** association metadata on relations — the last one deliberately *inert* to DDN-only tools: if the target file is absent, you get a warning and a muted "unresolved" note, never an error.
3. **Alien formats are import-only.** DDN and DDNA are the only formats tools display, render, or execute. BPMN XML/DI, XMI, DMN/CMMN XML, PNML, vendor stencils and friends may be *imported* — read and converted into DDN/DDNA — never run natively.
4. **Both standards and reference tools are open.** The viewer/designer includes supported DDNA automation alongside DDN rendering. Commercial product differentiation is separate from the format specification. Missing execution profiles are implementation gaps, not blanket closed-source exclusions.

## The six execution-model classes

DDNA's keystone observation: every standards family in scope reduces to one of six execution models, which fixes its step granularity, replay mode, and engine needs:

| Class | What it is | Examples |
| --- | --- | --- |
| **EM-1** Token runtime | semantics as token flow; a step is a node firing | BPMN, UML activity, flowcharts, EPC, Petri nets, IDEF0 |
| **EM-2** Declarative DAG evaluation | denotational evaluation over a requirement graph | DMN, decision tables |
| **EM-3** Lifecycle-FSM runtime | state machines with run-to-completion steps | UML state machines, flat lifecycles |
| **EM-4** Trace-set observational semantics | meaning is a set of legal traces | MSC, sequence diagrams |
| **EM-5** Spec-delegated evaluation | the host spec owns evaluation, delegated outward | (per chapter 2) |
| **EM-6** Conformance-specification | the artifact is a claims document, not a run | conformance-oriented families |

SDL holds a documented special position beside the classes; no-standard families (ER, DFD, C4, mind maps, org charts, VSM, network) are *unclassed* and get DDNA-defined semantics in the feature-catalog chapter. For replay, all operational classes reduce to a single interleaving model.

## Implemented profiles and engine boundaries

The client-side tool includes KEEL L0 for supported bounded expressions. The
`ddna.em2.dag-l0@1` profile evaluates dependency graphs;
`ddna.em2.tables-l0@1` supports explicit unique, first and collect decision rules.
These are bounded profiles, not full DMN/FEEL implementations. Existing EM-1/3/4
trace generation/replay remains limited to supported profiles.

EM-5 describes delegated evaluation. Chapter 15 and its boundary validator define
requests/results for constraints and reachability, but no solver or query engine
is installed in the live tool. EM-6 interpretation also remains outstanding.
The DDN renderer itself stays notation-only. None of these features connects to a
database or executes code stored in a note.

## Trace and replay

Every operational family reduces replay to **one recorded interleaving** — sanctioned by UML ("true simultaneity is excluded"), fUML (any legal interleaving conforms) and Z.120 (traces are sequentializations). So DDNA defines a single stamped, replayable **trace format** (the keystone chapter, `ddna/04-trace-format.md`). Trace *generation* is a DDNA-tool feature; trace *replay* is pure playback of static file data — the `[viewer-safe]` mark means exactly that: playback of what the file already declares, nothing executed on the fly.

## Where to read more

- `ddna/README.md` — scope and the relationship to `standard/` (siblings: DDN is the notation standard, DDNA cites it, never the reverse).
- `ddna/01-purpose-scope.md` … `15-delegated-evaluation-contracts.md` — the fifteen chapters; `ddna/families/` for per-family chapters; `ddna/appendix-known-errata.md` for the known-errata list.
- DDN-side mechanics: [Cross-file addressing](Guide-Cross-file-addressing) on this wiki, and the DDN specification's chapter on cross-file addressing and architecture containers.

*Status reminder: DDNA is a draft, pre-1.0 — conformance claims, tier boundaries and family coverage can still move; tier-3 license-gated families are pending by design.*

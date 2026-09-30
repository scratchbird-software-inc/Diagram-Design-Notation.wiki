# DDNA — the automation layer, in one page

**DDNA (DDN with Automation)** is a second, separate proposed open standard that attaches *automation* — traces, expression references, executable attributes — to DDN models. DDN says what things are and how they connect; DDNA says what they *do*. DDN is complete without it and never requires it.

**Status: full draft, pre-1.0.** All twelve chapters plus the appendix are full drafts; the per-family chapters have landed under `ddna/families/`, with the tier-3 license-gated families excepted. Everything below is grounded in those chapters, which live **in the repository under [`ddna/`](https://github.com/scratchbird-software-inc/Diagram-Design-Notation/tree/master/ddna)** — this page is an orientation, not the spec.

## The architecture in four rules

1. **The DDN file is the identity basis.** Every identity a DDNA file references is *defined in a DDN file*; DDNA files never invent base identities. One DDNA file may serve several DDN files, and then the combined identity space must be unique (collisions are a validation error, so a bare `@id` is never ambiguous).
2. **Both directions are declared.** A DDN file declares its associated DDNA expansion file(s); the DDNA file declares the base(s) it requires. The mechanism is DDN's own cross-file machinery: **architecture containers** (`architecture id { files: […]; }`), module-qualified references (`@module.id.path`), and **`x_link`** association metadata on relations — the last one deliberately *inert* to DDN-only tools: if the target file is absent, you get a warning and a muted "unresolved" note, never an error.
3. **Alien formats are import-only.** DDN and DDNA are the only formats tools display, render, or execute. BPMN XML/DI, XMI, DMN/CMMN XML, PNML, vendor stencils and friends may be *imported* — read and converted into DDN/DDNA — never run natively.
4. **Both standards are open; the tools are closed.** Anyone may implement DDNA from the open text. **The free ddn-viewer and ddn-designer display DDN only — DDNA execution is not part of the open tools**; DDNA tool support is commercial and closed-source. The closure lives at the product level, never in the specification.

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

## KEEL — the engine boundary

DDNA's hardest architectural rule: **tools must not partially re-implement expression languages**. (The DMN consistency obligations alone make a partial interpreter a trap.) The boundary is the **KEEL reference interface**: DDNA adopts the ITU-T Z.120 §5.3 host-function seam *verbatim* — a typed interface of nine functions (parse, type-check, name equality, conformance, free variables, substitution, fresh variables, and friends) by which a DDNA tool delegates evaluation to host engines. The tool orchestrates; the host's engine evaluates.

## Trace and replay

Every operational family reduces replay to **one recorded interleaving** — sanctioned by UML ("true simultaneity is excluded"), fUML (any legal interleaving conforms) and Z.120 (traces are sequentializations). So DDNA defines a single stamped, replayable **trace format** (the keystone chapter, `ddna/04-trace-format.md`). Trace *generation* is a DDNA-tool feature; trace *replay* is pure playback of static file data — the `[viewer-safe]` mark means exactly that: playback of what the file already declares, nothing executed on the fly.

## Where to read more

- `ddna/README.md` — scope and the relationship to `standard/` (siblings: DDN is the notation standard, DDNA cites it, never the reverse).
- `ddna/01-purpose-scope.md` … `12-what-remains.md` — the twelve chapters; `ddna/families/` for per-family chapters; `ddna/appendix-known-errata.md` for the known-errata list.
- DDN-side mechanics: [Cross-file addressing](Guide-Cross-file-addressing) on this wiki, and the DDN specification's chapter on cross-file addressing and architecture containers.

*Status reminder: DDNA is a draft, pre-1.0 — conformance claims, tier boundaries and family coverage can still move; tier-3 license-gated families are pending by design.*

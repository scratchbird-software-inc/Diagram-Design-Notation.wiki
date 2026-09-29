# Architecture descriptions (ISO/IEC/IEEE 42010)

If your organization describes architectures under ISO/IEC/IEEE 42010 — stakeholders, concerns, viewpoints, model kinds, rationale — this page shows which DDN building blocks play which role. The full mapping table lives in the standard's [alignment annex](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/specification/48-iso42010-alignment.html); this is the friendly version.

## The idea in one paragraph

A 42010 *architecture description* is a model plus a set of *views*, where each view is *governed by a viewpoint* that says which *concerns* it addresses for which *stakeholders*, expressed in a *model kind*. In DDN: the **module** is the description (data blocks are the model), each **view block** is a governed view — its `projection { profile }` names the model kind and its `select:`/`data:` scope frames what the viewpoint addresses — and **profiles** are the model kinds, each with its own checked vocabulary and rules.

## Who plays who

- **Architecture description** — the DDN module, or an explicit «ArchitectureDescription» node ([UAF Summary](Diagrams-UAF)) when the description should appear inside a diagram.
- **Stakeholder** — `role`, `team`, `organization` in any diagram; «Person»/«Organization»/«Post» in UAF personnel views.
- **Concern** — `issue` and `note` nodes with annotation relations for free-form concerns; `req.requirement` for formalized ones; «EnterpriseGoal» for motivational ones.
- **Viewpoint** — a «Viewpoint» node records it; the DDN `view` it governs carries the actual framing.
- **Model kind** — the profile on the view: flowchart, UML, BPMN, UAF domain, ladder… each is a model kind with enforced vocabulary.
- **Correspondence rules** — the endpoint contracts and profile validators that reject nonsense wiring automatically; `ref` and `derives` relations record explicit correspondences.
- **Rationale** — `decision` nodes attached with the `decision` annotation relation, backed by `evidence`, opened by `issue`.

## A sketch

```
data framing {
    object ad "Shop-floor architecture" { kind: "uaf.archdesc"; }
    object vp "Operations viewpoint" { kind: "uaf.viewpoint"; }
    object mr "Operational model" { kind: "uaf.modelref"; }
    object d1 "Cells over lines" { kind: "decision"; }
    relation why "" @d1 -> @ad { kind: "decision"; }
}
```

A complete, renderable version ships as `examples/basics/89-uaf.ddn` — open it in the [tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/) and look at the summary view.

## What this isn't

DDN does not certify 42010 conformance, exchange architecture descriptions in other tools' formats, or run evaluation methods — it draws and validates the descriptions. The boundary is the same one the [exclusions page](UML-not-supported) describes.

## More like this

- [UAF diagrams](Diagrams-UAF) · [Architecture diagrams](Diagrams-Architecture) · the normative [alignment annex](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/standard/specification/48-iso42010-alignment.html)

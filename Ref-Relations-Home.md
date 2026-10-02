# Reference — relations, the short version

> Also on the website: [relations reference](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/relations.html).

Relations are the lines. In DDN every line is *typed*: it declares what kind of connection it is, and the drawing follows from that — dashed open arrows for dependencies, solid filled arrows for flows and control, crow's feet for structural cardinality. You never draw an arrowhead by hand; you say what the connection *means*.

Pick a family to browse all 185 relation kinds:

| Family | Relations | One-line gist |
| --- | --- | --- |
| [Structural relations](Ref-Relations-Structural) | 35 | things belong together; the only lines that carry cardinality marks |
| [Flow (data movement) relations](Ref-Relations-Flow) | 34 | data moves this way |
| [Dependency & reference relations](Ref-Relations-Dependency) | 39 | this needs that — no data implied |
| [Mapping & representation relations](Ref-Relations-Mapping) | 20 | this stands for that |
| [Control & orchestration relations](Ref-Relations-Control) | 24 | what happens next |
| [Lineage & derivation relations](Ref-Relations-Lineage) | 11 | where this came from |
| [Governance & responsibility relations](Ref-Relations-Governance) | 14 | who owns it, which rules apply |
| [Annotation relations](Ref-Relations-Annotation) | 8 | margin notes attached to the model |

The common questions:

- **Which arrowhead do I get?** The family decides. Structural lines are plain until you add marks; dependency/mapping/governance end in open arrows; flow/control/lineage end in filled arrows; annotations have no arrowheads.
- **How do I say "many"?** Only on structural relations: `source_mark:` / `target_mark:` with `one`, `zeroone`, `many`, `zeromany` — see [structural relations](Ref-Relations-Structural).
- **A crossing line — is that a join?** No. Crossings are never connections; only a declared filled *junction* dot joins lines.
- **Can I control the route?** Yes, with hints (`route { via: … }`) rather than pins — see [Layout and appearance](Guide-Layout-and-appearance).

The elements these relations connect live in the [element kind reference](Ref-Element-reference).

---

*Applies to DDN 0.7.0.*

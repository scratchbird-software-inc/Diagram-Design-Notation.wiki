# Tree diagrams — org charts, tidy and radial trees, mind maps

## 1. What they are

A tree diagram draws **hierarchy**: every thing has exactly one parent, and the levels read as ranks. DDN draws trees three ways — the classic top-down *tidy tree* (org charts, work breakdowns), the *radial tree* (same hierarchy fanned out in a circle), and the free-flowing *mind map* for brainstorms.

![An org chart: a CEO, three VPs, and four team leads in a tidy tree](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/org-tree-1.svg)

## 2. What they're for

Trees answer "**who contains whom?**" — reporting lines, folder structures, tournament brackets, product breakdowns. The shape is honest about the one-parent rule: if your world has things with two bosses, a tree will (correctly) fight you, and that fight is information.

Mind maps use the same skeleton for a looser job: getting ideas out of heads fast, organized just enough. The radial tree earns its circle when a hierarchy is *wide* — dozens of leaves that would scroll forever in a top-down layout fit around a ring.

## 3. Why these and not others

- **Tree vs network:** if children can have several parents, or links loop, you have a [network](Diagrams-Networks), not a tree. Force it into a tree and you'll hide the tangle you needed to see.
- **Tidy vs radial vs packed:** tidy trees are best for *reading names* (org charts); radial trees for *many leaves*; packed layouts (sunburst, treemap) for when **size matters** — those get [their own page](Diagrams-Trees-Packed).
- **Mind map vs outline:** same content, but the picture shows structure at a glance and invites additions in a way a indented list never does.
- **Org chart vs matrix:** who reports to whom → tree; who *does* what on which task → a [RACI matrix](Diagrams-Matrices).

## 4. Example use cases

- **A club or company org chart** ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/26-org-chart.ddn&mode=explore)).
- **Work breakdown structure** for a project ([live WBS](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/27-wbs.ddn&mode=explore)).
- **A brainstorm mind map** ([live mind map](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/28-mind-map.ddn&mode=explore)).
- **Sales hierarchy as tidy and radial trees** from plain records ([live tree charts](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/63-tree-charts.ddn&mode=explore)).

## 5. Meet the symbols

**The node.** Every box is one thing. In an org chart it's a role (`analysis.role`); in a mind map it's an idea (`object`, `term`). The kind picks the look; the *relations* pick the tree.

**Mind-map specifics.** Mind-map entities have rounded corners, and branches always leave from the vertical centre of an entity's left or right side — the root branches from *both* sides, which is what gives the map its balanced, grows-both-ways shape. Entities can carry free-form note text (their description): the box auto-sizes up to ten rows, then a small scrollbar pans the rest, and dragging the lower-right handle in the tool makes the window bigger or smaller — a presentation tweak, never a change to your source. Relation names print right on the branches, so no separate relationship key clutters the map.

**The hierarchy relation.** The arrow that means "parent of". For the org profile you declare it explicitly in the layout: `hierarchy: [reports_to]` with a `root:` — DDN then computes levels and places everything. That's the nice part: you only write who reports to whom, and the chart's tidy ranks are derived, never drawn by hand.

**The level.** Depth in the tree *is* the meaning: rank, abstraction, generality. A tidy tree puts parents above children; a radial tree puts them closer to the centre. Either way, distance from the root is seniority/scope.

**The branch.** Everything under one node — a VP's whole department, one theme of a brainstorm. Comparing branch *sizes* is often the real question ("why does Finance have one lead and Engineering two?"), and trees answer it for free.

**Records-as-trees.** The chart-family trees (`chart.tidytree@1`, `chart.radialtree@1`) build the hierarchy from dotted paths in records — `"North.Hardware.Tools"` becomes North → Hardware → Tools. No objects or relations at all: paths in, tree out.

## 6. Make it yourself

A tiny hockey-club org chart. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.org.hockey";

// A tiny hockey-club org chart.
data club {
    object president "President" { kind: "analysis.role"; }
    object head_coach "Head coach" { kind: "analysis.role"; }
    object treasurer "Treasurer" { kind: "analysis.role"; }
    object goalie_coach "Goalie coach" { kind: "analysis.role"; }
    object equipment "Equipment manager" { kind: "analysis.role"; }
    relation r1 @president -> @head_coach { kind: reports_to; }
    relation r2 @president -> @treasurer { kind: reports_to; }
    relation r3 @head_coach -> @goalie_coach { kind: reports_to; }
    relation r4 @head_coach -> @equipment { kind: reports_to; }
}

format options {
    layout org { algorithm: tree; direction: down; root: @club.president; hierarchy: [reports_to]; }
}

view org_chart "Hockey club / org chart" {
    data: [@club]; layout: @options.org;
    projection { kind: graph; profile: "org.tree@1"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the bigger org example live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/26-org-chart.ddn&mode=explore) · [Try the radial tree live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/63-tree-charts.ddn&mode=explore) (flip between the tidy and radial views of the same records)

**Gentle next steps:**

1. **Hire someone.** Add an assistant coach under the head coach — one object, one relation. The tree rebalances itself.
2. **Change direction.** In the layout, `direction: down` → `direction: right`. Same org, sideways — sometimes that fits a slide better.
3. **Turn it into a mind map.** Point the same data at the `mindmap.basic@1` profile (drop the org layout) and see how the same parent/child facts loosen up.

**Common mistakes:**

- **Dotted-line second bosses.** If someone reports to two people, an org chart can't say it honestly — draw the primary line and put the other in a note or a [matrix](Diagrams-Matrices).
- **Ten levels deep.** Trees wider than they're deep read well; the reverse is a staircase. Split deep trees at natural branch points into several views.
- **Ranks that aren't ranks.** If "level 3" means three different things in three branches, the tree is lying by shape. Fix the data, not the drawing.
- **Mind-mapping in straightjackets.** A mind map with exactly three ideas per branch, all parallel in length, is an outline pretending. Let the branches be lopsided; prune later.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [governance & responsibility kinds](Ref-Kinds-Governance) · [concept & model kinds](Ref-Kinds-Concept) · [structural relations (cardinality marks)](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Packed trees — sunburst, circle packing, treemaps](Diagrams-Trees-Packed) · [Networks](Diagrams-Networks) · [Matrices](Diagrams-Matrices) · [Charts](Diagrams-Charts)

---

Applies to DDN 0.7.x.

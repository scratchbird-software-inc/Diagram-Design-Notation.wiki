# Live data — diagrams that keep up

Some diagrams are portraits; others are supposed to *keep breathing*. This guide explains DDN's live-data model in plain words: who does what, what "refresh" actually means, and how not to lie when the feed is empty.

## The idea in one breath

Your DDN file declares the *shape* — the views, the bindings, the chart of a data block. A **host** (the page, app, or dashboard the diagram lives in) owns the *freshness*: it fetches new numbers on whatever schedule makes sense, swaps them in, and re-renders. DDN never polls anything by itself. That split is deliberate, and it's the most important sentence on this page:

- **The host owns:** timers, fetch, auth, retries, how often, what "current" means.
- **DDN owns:** keeping identity and meaning straight when the data changes, validating the swap, and drawing the result.

## Keyed refresh — why `key` is the hero

The swap call is `ws.replaceData("metrics", rows)`. The subtle danger in any refresh is *identity*: if "Alpha" moves from row 1 to row 3, is it still the same thing? DDN's answer: **match by key, never by position.**

- Records carry an optional `key`, matched against declaration ids. Reordered payloads can't scramble identities; same values in → **byte-identical** picture out; new values → only the marks move.
- Author refresh-target data as [`records` blocks](Guide-Compact-syntax): **row ids *are* the keys**, so the compact authoring form and the refresh contract snap together.
- It's **transactional**: every view is validated against the candidate data *before* commit. A bad swap (type mismatch, a referenced record removed, broken source) is rejected whole — `{ committed: false }` with coded reasons (`DDN-E012`), never a half-updated diagram.
- **Membership is honest about additions and removals.** Selector views (`data: [@block]`) pick up new records automatically. Explicitly bound views (chart `records: [@a, @b, @c]`) keep exactly their bound records and *warn* (`DDN-W015 addedRecordsNotVisible`) instead of silently growing a series; removing a record a view references is rejected. A dashboard that quietly lies is worse than no dashboard.

## Empty states — the moment dashboards usually fib

Feeds fail. The honest behaviours:

- **Empty refresh is legal** (subject to the removal rule above): a graph view draws an empty canvas; charts and tables authored with `records: []` render their *declared empty state* — the picture says "nothing here" instead of pretending.
- **Filter-to-empty still fails** (`DDN-PJ012`): a filter that leaves zero points is a bug to fix, not a state to show.
- And the recurring wiki rule: **a hole is not a zero**. Mark unknown values `missing`/`null` in the records rather than inventing numbers — the chart shows the gap.

## Patterns that work

1. **One workspace, one timer.** Create the workspace once, `replaceData` on a sane interval, re-render. "Sane" = the speed of the slowest decision the dashboard feeds ([dashboards](Diagrams-Dashboards)).
2. **Bind explicitly what must not grow.** Use `records: [@…]` lists for fixed panels; use selector membership for feeds where new rows *should* appear.
3. **Depth for emphasis.** Iso charts bind a second number to [extrusion depth](Diagrams-Isometric) and animate the change with a short transition — the eye follows what moved.
4. **Keep views inside the live budgets.** Live/refresh views cap at 128 elements / 384 relations (`LIVE013`); bigger stories split across panels or drill-down views.

## See it working

The runnable embeds do the whole thing in a browser tab:

- **[Data refresh](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/data-refresh.html)** — a bar chart whose numbers swap on a timer; read its source, it's about twenty lines.
- **[Iso load monitor](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/embed/iso-load-monitor.html)** — the same with data-bound isometric depth growing and shrinking each tick.
- The authoring side: [59-data-refresh example in the tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/59-data-refresh.ddn&mode=explore) — the comments in that file are the contract, in prose.

For the API details (workspace, `renderSync`, embedding), start at [Dev quickstart](Dev-Quickstart).

**Common mistakes:**

- **Positional refresh.** Swapping rows without keys and letting order carry identity — one server-side sort and your "Alpha" bar is somebody else. Keys, always.
- **Polling too fast.** Refreshing every second when the decision is daily trains people to ignore the dashboard. Match the timer to the decision.
- **Zeros for unknowns.** Plotting 0 where data is missing manufactures a story. Use the missing/null states.
- **Ignoring the transactional failure.** `replaceData` returns `{ committed: false }` with structured reasons — check it, log it, show last-good data with a stale marker rather than silence.

## Where next

- [Dashboards](Diagrams-Dashboards) — composing refreshed views into panels.
- [Compact syntax](Guide-Compact-syntax) — `records` blocks, the refresh-friendly authoring form.
- [Dev quickstart](Dev-Quickstart) · [Passing data in and out](Dev-Passing-data-in-and-out)

---

Applies to DDN 0.7.x.

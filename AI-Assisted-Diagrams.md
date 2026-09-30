# AI-assisted diagrams — let a chat AI write the DDN for you

You don't have to learn DDN's syntax to use it. The project ships **one file that contains the whole language** — every element kind, every relation, every property, every chart type, every error code with its fix, plus two dozen worked examples. Hand that file to a chat AI, and it can write diagram source for you from a plain-language description. This page is the recipe.

## Why this works (and isn't a gimmick)

AIs guess. When you ask a chat AI for "an ER diagram", it happily invents notation that *looks* right but isn't quite anything. The trick is that **DDN is text, and the entire dialect fits in one file** ([DDN-AI-REFERENCE.md](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/DDN-AI-REFERENCE.md), about 420 KB). When the AI has the actual rulebook in front of it, it stops guessing and starts *copying from the rules* — the same way you write better SQL when the schema is in the prompt.

And there's a safety net: **DDN is validated**. If the AI does get something wrong, the tool refuses to render and names the exact error and line — you can even paste that error back to the AI and it will fix itself. Nothing silently draws the wrong picture.

## The recipe

1. **Download the reference:** [DDN-AI-REFERENCE.md](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/download/DDN-AI-REFERENCE.md). That's the stable link — the file is *generated* from the language registry and rebuilt on every site publish, so the copy there is always current. (The git repository doesn't commit it, precisely because a hand-kept copy would go stale.)
2. **Give it to the AI.** Paste it into your chat (Claude, ChatGPT, whatever you use) or attach it as a document/context. Any chat AI works; ones with bigger context windows hold the whole file most comfortably.
3. **Describe your diagram in plain language.** "Draw me a flowchart of our order process: order comes in, payment is checked, on failure it goes back to the customer, on success we pick, pack and ship." The AI writes the DDN source.
4. **Paste the source into the [live tool](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html)** (or the viewer/designer). The diagram appears. If anything's wrong, the tool says exactly what — paste the message back to the AI, get the fix, paste again.
5. **Iterate in English.** "Add a step for gift wrapping between pack and ship." Each round trip is seconds.

## Tips from experience

- **Be specific about the story, not the syntax.** "Which boxes, which arrows, in what order" is what the AI needs. It knows the shapes from the reference.
- **One diagram per chat thread** keeps the AI's attention on your model instead of yesterday's.
- **Ask for the source only.** You want the DDN text, not the AI's own drawing — the tool does the drawing, deterministically, the same way every time.
- **Browse the [field guide](Guide-Field-Guide) for ideas.** Every chapter's example is real DDN you can point the AI at: "make mine like this one, but for a bakery."

## Honest limits

The AI's *diagram content* is only as good as your description — it will happily model a wrong process correctly. And very large diagrams still want a human splitting them into views. But the *notation* stops being the bottleneck: that's the point of the file.

*Related: [Your first diagram](Guide-Your-first-diagram) (the by-hand route), [Compact syntax](Guide-Compact-syntax) (what the AI will probably write), [The field guide](Guide-Field-Guide).*

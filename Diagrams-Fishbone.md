# Fishbone diagrams (cause and effect)

## 1. What it is

A fishbone diagram (also Ishikawa, or cause-and-effect) organizes a brainstorm about **why something goes wrong**. The problem sits at the fish's head; big category bones angle off the spine; possible causes hang off the bones as smaller bones. It looks like a fish skeleton, and it's the friendliest structured brainstorm ever drawn.

![A fishbone diagram: an effect with category bones and contributing causes](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/fishbone-basic-1.svg)

## 2. What it's for

When something's broken, the first explanation offered is usually somebody's favourite suspect, not the cause. The fishbone fixes the *process*: fill every category bone before judging any of them, and the team is forced past its biases — maybe it's not the new shooter; maybe it's that nobody repped the power play all week. It's the standard first move in quality work (it's one of the classic seven QC tools) because it turns "whose fault" into "what are all the candidate causes".

## 3. Why this one and not another one

- **Fishbone vs flowchart:** a [flowchart](Diagrams-Flowcharts) shows what *should* happen; a fishbone organizes guesses about why it *didn't*. Different moments in the same investigation.
- **Fishbone vs fault tree:** fault trees ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/basics/53-fault-event-tree.ddn&mode=explore)) decompose one failure into *logical* combinations (AND/OR gates) — rigorous, deductive. A fishbone is a *brainstorm organizer* — looser, faster, earlier. Fishbone first, fault tree when you need the math.
- **Fishbone vs mind map:** a [mind map](Diagrams-Trees) wanders anywhere; the fishbone's categories give the brainstorm a spine (sorry) so coverage is systematic.
- Once causes are *confirmed*, they leave the fishbone and become work: a [decision table](Diagrams-Decision-tables), a fix, a control.

## 4. Example use cases

- **Inspection failures on a line:** equipment, materials, method, measurement, people, environment ([live example](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) — "01 / Possible causes", including a sketchy hand-drawn variant).
- **A cold power play:** the example below — people, practice, equipment.
- **Missed delivery dates:** suppliers, scheduling, transport, weather.
- **Support-ticket spikes:** release changes, documentation gaps, seasonal load.

## 5. Meet the symbols

**The head (effect).** One object, `kind: "quality.effect"`, named in the view with `effect: @causes.effect`. Phrase it as a *measurable problem* ("power play at 8%", not "power play bad") — vague heads grow vague bones.

**The category bones.** `kind: "quality.category"` — the big angles off the spine. Manufacturing's classic 6 Ms (Machine, Method, Material, Man, Measurement, Mother Nature) are a starting checklist, not a law: pick categories that fit *your* problem. Their job is coverage — they make the team look in corners it would skip.

**The cause bones.** `kind: "quality.cause"` hanging off a category: "Zone entries too slow" under People. All relations are `quality.cause`, so the diagram is just a small graph the profile arranges into fish shape.

**The sub-cause.** A cause can hang off another cause ("calibration interval too long" → "calibration drift") — cause-of-a-cause is where root causes hide, and the fishbone draws them as finer bones. One cause can even appear under two categories; the diagram allows it, because reality does.

**Reading it backwards.** Start at the head, walk a bone outward: "the power play is cold; one family of suspects is practice; within that, no reps this week". Every path is a testable hypothesis, not an accusation.

## 6. Make it yourself

A cold power play, dissected. Paste it into the [tool's source drawer](Guide-Using-the-tool) and Apply:

```
ddn "0.5";
module "wiki.fishbone.powerplay";

// Why is the power play cold? A cause-and-effect (fishbone) diagram.
data causes {
    object effect "Power play not scoring" { kind: "quality.effect"; }
    object people "People" { kind: "quality.category"; }
    relation c0 "Possible cause category" @people -> @effect { kind: "quality.cause"; }
    object drills "Practice" { kind: "quality.category"; }
    relation c1 "Possible cause category" @drills -> @effect { kind: "quality.cause"; }
    object gear "Equipment" { kind: "quality.category"; }
    relation c2 "Possible cause category" @gear -> @effect { kind: "quality.cause"; }
    object entries "Zone entries too slow" { kind: "quality.cause"; }
    relation e0 "Possible contributing cause" @entries -> @people { kind: "quality.cause"; }
    object hands "Shooters gripping too tight" { kind: "quality.cause"; }
    relation e1 "Possible contributing cause" @hands -> @people { kind: "quality.cause"; }
    object reps "No power-play reps this week" { kind: "quality.cause"; }
    relation e2 "Possible contributing cause" @reps -> @drills { kind: "quality.cause"; }
    object sticks "Sticks too whippy" { kind: "quality.cause"; }
    relation e3 "Possible contributing cause" @sticks -> @gear { kind: "quality.cause"; }
}

view powerplay "Cold power play / fishbone" {
    data: [@causes];
    projection { kind: fishbone; profile: "fishbone.basic@1"; effect: @causes.effect; relation: "quality.cause"; }
    publication { size: content; fit: none; overflow: error; }
}
```

[Try the quality fishbone live](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?src=../examples/quality/views.ddn&mode=explore) (and its hand-drawn night-theme twin — same data, different dressing)

**Gentle next steps:**

1. **Add a category.** "Schedule" (games bunched up, no rest) with two causes. The skeleton just grows a bone.
2. **Go one level deeper.** Give "Zone entries too slow" its own cause ("centre swings too low"). Sub-bones are where root causes live.
3. **Vote with the diagram.** In your next retro, draw the fishbone first and dot-vote the bones — notice how the favourite suspect shrinks when every category is populated.

**Common mistakes:**

- **Stopping at favourite suspects.** A fishbone with one bone is a opinion with fins. Every category gets populated before any cause gets debated.
- **Solutions disguised as causes.** "Need better sticks" is a solution; "sticks too whippy for our shooters" is the cause that lets you *test* solutions.
- **The vague head.** "Morale is low" can't be boned out; "power-play goals per game dropped from 0.8 to 0.2" can.
- **Confusing brainstorm with proof.** The fishbone collects *candidates*. Circle the likely ones, then go get evidence — that's the next diagram's job.

## Elements & relations used

Every symbol on this page (and every variant of it) is explained in the reference: [concept & model kinds](Ref-Kinds-Concept) · [evidence & documentation kinds](Ref-Kinds-Evidence) · [structural relations (cardinality marks)](Ref-Relations-Structural) — or browse the [full element & relation catalogue](Ref-Element-reference).

## More like this

- [Flowcharts](Diagrams-Flowcharts) · [Decision tables](Diagrams-Decision-tables) · [Trees](Diagrams-Trees) · [Statistical charts](Diagrams-Charts-Statistical)

---

Applies to DDN 0.7.x.

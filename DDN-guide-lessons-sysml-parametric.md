![Equations, newer rules: The same, checked against newer rules.](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/profiles/sysml-parametric-2.svg)

[Field guide](DDN-guide)  / Standards families

# SysML parametric diagram

Constraint blocks (equations) bound to the value properties of blocks — the system's arithmetic made explicit.

[sysml.parametric@2](DDN-reference-profiles-sysml-parametric-2) New DDN source

[Open viewer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F85-sysml-blocks.ddn&view=parametric&mode=view) [Open designer](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F85-sysml-blocks.ddn&view=parametric&mode=design) [Run verifier](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/tools/index.html?example=examples%2Fbasics%2F85-sysml-blocks.ddn&view=parametric&mode=verify) [Download DDN](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/examples/basics/85-sysml-blocks.ddn)

## Why use it?

Performance claims stop being adjectives when the balance equations are drawn and bound to real properties.

## When it helps

Trade studies: mass, power, flow, cost — any "the numbers must add up" argument.

## How to read it

- Rounded boxes are constraint properties (equations); small circles are parameters bound to values.

- Binding connectors wire equation parameters to block value properties.

## What you need

- The constraint blocks (equations)

- The value properties they constrain

- The bindings

## Things to check

- Do not leave a parameter unbound — an equation with a free variable checks nothing.

- Units are part of the property; a binding across unit systems is a defect.

**Scope of this diagram**

Declared constraints and bindings; solving or simulating the equations is out of scope.

## Work with the converted example

- Open the viewer and select `parametric`. Inspect the rendered view and its source.

- Open the designer. Keep the selected profile and inspect its legal palette and property controls.

- Change one displayed title or an appropriate data value. Check the live update in the resulting diagram.

- Run the verifier and review its diagnostics before moving complete content into review.

- Download your edited DDN source to retain the change.

The example uses the indentation-based `ddn-next-1` dialect. [The language guide](DDN-guide-language)  explains reusable definitions, dotted data rows and explicit property blocks.

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/guide/lessons/sysml-parametric.html). Current contract: `ddn-next-1`, utility API 1.0.

[Reference](DDN-reference)  / [Profiles](DDN-reference-profiles)

Profile contract

# term.glossary@1

Linked glossary (initial pack): a record of the terms an author lists, each with its preferred label, aliases, definition, scope and status, and the links between terms (broader, narrower, related, replaced by) as the author wrote them. A header band holds the name of the glossary, its scope and a note. One table lists every term in the order written (columns No., Term, Aliases, Definition, Scope, Status, Links); a status is a chip, a link that matches a term shows that term's number and preferred label, and a link that matches no term is drawn as written in a dashed box with the words not in this glossary. Under the table an indented outline, Broader and narrower, shows the hierarchy the links write. A caption gives the counts. The glossary only writes down what the author wrote: it never decides what a word means, never judges a definition, never merges or equates terms, never translates, and is not a multilingual terminology authority.

graph projection Linked glossary

[Open this profile in the gallery](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/gallery/index.html#profile-term-glossary-1)

## Primary palette

[`object`](DDN-reference-roles-object)

Additional context roles

[`note`](DDN-reference-roles-note)

## Profile verification

- The view options are term_record (text: the name of the glossary exactly as written; required), term_scope (text as written: what field or project it covers; optional) and term_note (text; optional). All three are prefixed so that they cannot be mistaken for another profile's options. An element is an object with x_term.kind term. A term is numbered T1, T2, T3 in the order written; its title is the preferred label as written; x_term.id, x_term.definition, x_term.scope, x_term.source and x_term.note are text as written; x_term.aliases is a list written with semicolons (split at every semicolon, each item trimmed, empty items dropped) drawn one alias on each line as written; x_term.status is one of the fixed lowercase words draft, approved, deprecated (the author's own record: nothing is approved by writing it); x_term.broader, x_term.narrower and x_term.related are lists written with semicolons of the preferred labels or ids of other terms; x_term.replaced_by is one preferred label or id (it is not a list; it is meant for a deprecated term). Two texts are matched when they are equal ignoring capital letters and spaces at both ends; a link text matches the preferred label or the id of a term, and the first term in the order written with that label or id is the match. A link is each item of broader, narrower and related and the replaced_by text when it is written. A glossary with a record name has a header band (name, scope, note); the table has one row for each term in the order written, each cell wrapped to the width of its column, every authored text drawn and nothing cut: the Term cell holds the preferred label in bold and then the id; the Aliases cell one alias on each line; the Definition cell the definition and then, in smaller type, Source: and the source and Note: and the note; the Scope cell the scope; the Status cell a chip with the word; the Links cell the links in the groups broader, narrower, related and replaced by (in that order, each link in the order written) as lines of the form word: number and preferred label of the matched term (for example broader: T3 Water) and, for a link that matches no term, a dashed box holding the word and the text as written and the words not in this glossary. A link to the term itself matches that term and is drawn as any matched link. Under the table the outline Broader and narrower lists the terms as an indented list: the parents of a term are the terms its broader list names and the terms whose narrower list names it (a term named as its own parent is ignored); the roots are the terms with no parent, in the order written; the children of a term are the terms that have it as a parent, in the order written, each one level further in; a term that appears again below itself (a cycle) is shown once more with the words (repeats) and is not followed further; a term with several parents is shown under each of them; a term that no root reaches (it lies on a cycle) is taken as a further root in the order written. Each outline line is the number and the preferred label. A term whose kind is missing or unknown is listed under a last heading. The only derived values are the matches, the numbers, the outline and the caption: t terms (1 term), then a colon and one count for each status in the order draft, approved, deprecated written as the word and the count (zero counts are left out; no colon when no term has a status word), then a semicolon, l links and u unmatched (each written with its count; l counts every link, u the links that match no term). Nothing is inferred and no quality score is made. Not in version 1: multilingual labels or translation, automatic equivalence or mapping to other vocabularies, SKOS or RDF import or export, concept schemes and collections, versioning of terms, term approval workflows (the status word is only the author's record), external authority lookup.

- DDN-TERM-RECORD: no term_record is a warning while drafting and an error in a review. DDN-TERM-KIND: an unknown kind is an error; a missing kind is a warning while drafting and an error in a review. DDN-TERM-STATUS (error): a status that is not draft, approved or deprecated. DDN-TERM-LINK (warning): a link that matches no term. DDN-TERM-SELF (warning): a link from a term to itself. DDN-TERM-BROADER (warning): the broader and narrower links form a cycle, reported once; a term that is both broader and narrower of the same other term. DDN-TERM-DEPRECATED (warning): a deprecated term with no replaced_by; replaced_by written on a term that is not deprecated. DDN-TERM-DEFINITION (warning): a term with no definition. DDN-TERM-DUPLICATE (warning): two terms with the same preferred label ignoring capital letters and spaces at both ends; a preferred label equal to an alias of another term. DDN-TERM-ALIAS (warning): an alias repeated within a term. DDN-TERM-EMPTY (warning): no term. No diagnostic is made about the wording or the length of a definition.

## Profile defaults

Explicit file settings override eligible CSS, then these profile defaults and the common standard apply. Unspecified semantic facts remain unspecified.

```
{
  "projection.kind": "graph",
  "projection.profile": "term.glossary@1"
}
```

## Projection properties

`kind, profile, inputs, analysis_budget, traces, iso, depth`

[Search the property codex](DDN-reference-properties)

## Design operations

- Write the name of the glossary in the view as term_record (and term_scope and term_note if they apply); create one object for each term in the order you want them shown, with kind term, the preferred label as the title, and id, aliases (separated by semicolons), definition, scope, status (draft, approved or deprecated), broader, narrower and related (the preferred labels or ids of other terms, separated by semicolons), replaced_by (one label or id), source and note as they apply.

**Bounded analysis**

Structural verification and display only; no execution or implied process engine.

## Outside this profile

- multilingual labels or translation

- automatic equivalence or mapping to other vocabularies

- SKOS or RDF import or export

- concept schemes and collections

- versioning of terms

- term approval workflows

- external authority lookup

- any judgement of what a word means or of the quality of a definition

Source: [DDN website](https://scratchbird-software-inc.github.io/Diagram-Design-Notation/reference/profiles/term-glossary-1.html). Current contract: `ddn-next-1`, utility API 1.0.

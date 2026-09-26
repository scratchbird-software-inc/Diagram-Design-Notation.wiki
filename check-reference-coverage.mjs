// B1-054 acceptance gate: diffs wiki reference coverage against the runtime
// registries. Every element kind (core + profile) and every relation
// (core + profile) must appear exactly once across the Ref-Kinds-* /
// Ref-Relations-* pages. Exit 1 on any gap, extra, or duplicate.
import fs from 'node:fs';
import path from 'node:path';

const REPO = '/home/dcalford/Sandbox/Diagram-Design-Notation';
const WIKI = path.resolve(new URL('.', import.meta.url).pathname);

const core = (await import(path.join(REPO, 'notation/runtime/assets/catalogue.js'))).default;
const prof = (await import(path.join(REPO, 'notation/runtime/assets/profiles-catalogue.js'))).default;

const wantKinds = [...core.kinds, ...prof.kinds].map(k => k.keyword);
const wantRels = [...core.relationships, ...prof.relationships].map(r => r.keyword);

function collect(pattern) {
  const found = [];
  for (const f of fs.readdirSync(WIKI)) {
    if (!pattern.test(f)) continue;
    const md = fs.readFileSync(path.join(WIKI, f), 'utf8');
    for (const m of md.matchAll(/^### .+?\(`([^`]+)`\)\s*$/gm)) found.push({ kw: m[1], page: f });
  }
  return found;
}

function diff(label, wanted, found) {
  const byKw = new Map();
  for (const f of found) (byKw.get(f.kw) || byKw.set(f.kw, []).get(f.kw)).push(f.page);
  const missing = wanted.filter(k => !byKw.has(k));
  const extra = [...byKw.keys()].filter(k => !wanted.includes(k));
  const dup = [...byKw.entries()].filter(([, p]) => p.length > 1);
  let bad = 0;
  for (const k of missing) { console.log(`MISSING ${label}: ${k}`); bad++; }
  for (const k of extra) { console.log(`EXTRA   ${label}: ${k} (in ${byKw.get(k).join(', ')})`); bad++; }
  for (const [k, p] of dup) { console.log(`DUP     ${label}: ${k} (in ${p.join(', ')})`); bad++; }
  console.log(`${label}: registry=${wanted.length} covered=${byKw.size} missing=${missing.length} extra=${extra.length} duplicates=${dup.length}`);
  return bad;
}

let bad = 0;
bad += diff('kind', wantKinds, collect(/^Ref-Kinds-.+\.md$/));
bad += diff('relation', wantRels, collect(/^Ref-Relations-(Structural|Flow|Dependency|Mapping|Control|Lineage|Governance|Annotation)\.md$/));
if (bad) { console.log(`\nCOVERAGE FAIL (${bad} problems)`); process.exit(1); }
console.log('\nCOVERAGE PASS');

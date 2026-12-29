const assert = require('node:assert/strict');
const fs = require('node:fs');
global.window = {};
for (const script of ['catalog', 'free-library', 'ai-learning', 'atlas-data', 'search'])
  require('../site/' + script + '.js');
const data = window.ATLAS, original = window.TOHKHHUI_CATALOG;
const {rank, docs, pages} = window.AtlasSearch(data);
assert.deepEqual(data.archived, original.archivedVideoIds);
const ids = new Map(data.resources.map(r => [r.id, r]));
assert.equal(ids.size, data.resources.length);
const urls = new Set();
for (const r of original.resources) {
  const active = ids.get(data.aliases[r.id] || r.id);
  assert(active);
  if (!data.aliases[r.id]) assert.equal(active.url, r.url);
  for (const p of r.placements) assert(active.placements.some(x =>
    x.track === p.track && x.category === p.category && x.topic === p.topic));
}
for (const r of data.resources) {
  const link = new URL(r.url);
  assert.equal(link.protocol,'https:');
  const norm = link.hostname === 'github.com' ? r.url.toLowerCase().replace(/\/$|\.git$/,'') : r.url.replace(/\/$/,'');
  assert(!urls.has(norm)); urls.add(norm);
}
for (const t of data.tracks) {
  const html=fs.readFileSync(__dirname+'/../site/'+t.id+'.html','utf8');
  assert(html.includes('data-domain="'+t.id+'"'));
  assert.equal(t.steps.length,5);
  for (const topic of t.topics)
    assert(data.resources.some(r=>r.placements.some(p=>p.track===t.id && p.topic===topic)));
}
for (const term of ['Teardown','OpenFilm','Manim','Blender','Motion Canvas','Agentic Filmmaking','Teardwon']) {
  const results = rank(docs,term);
  assert(results.some(x=>x.r.tracks.includes('creative-engineering')),term);
  assert(rank([...pages,...docs],term).length);
}
assert.equal(rank(docs,'Teardwon')[0].r.title,'Teardown');
const creative=data.resources.filter(r=>r.tracks.includes('creative-engineering'));
assert.equal(new Set(creative.map(r=>r.collection)).size,14);
assert(creative.every(r=>r.terms && r.tech && r.level && r.cost && r.exercise && r.verification));
console.log(data.tracks.length, 'domains,', ids.size, 'URLs,', creative.length, 'creative resources. Atlas checks passed.');

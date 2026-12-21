'use strict';
const assert = require('node:assert/strict');
global.window = {};
require('../site/catalog.js');
require('../site/free-library.js');
const catalog = window.TOHKHHUI_CATALOG;
const ids = new Map(catalog.resources.map(r=>[r.url,r.id]));
require('../site/ai-learning.js');
const {id,certificateTopic,roadmap}=window.TOHKHHUI_AI;
const rows=catalog.resources.filter(r=>r.tracks.includes(id));
const placements=rows.flatMap(r=>r.placements.filter(p=>p.track===id));
const topics=new Set(placements.map(p=>p.topic));
assert.equal(rows.length,180);
assert.equal(rows.filter(r=>ids.has(r.url)).length,85);
assert.equal(new Set(catalog.resources.map(r=>r.id)).size,catalog.resources.length);
assert.equal(new Set(catalog.resources.map(r=>r.url)).size,catalog.resources.length);
for (const r of rows) {
  assert.equal(new URL(r.url).protocol,'https:');
  if(ids.has(r.url)) assert.equal(r.id,ids.get(r.url));
  assert.ok(r.title && r.description);
}
assert.deepEqual(topics,new Set(catalog.curriculumTopics[id]));
assert.ok(placements.every(p=>catalog.categories.includes(p.category)));
assert.equal(placements.filter(p=>p.topic===certificateTopic).length,7);
assert.equal(roadmap.length,5);
console.log('AI domain checks passed',rows.length,'resources across',topics.size,'filters');

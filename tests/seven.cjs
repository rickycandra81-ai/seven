// Run with node tests/seven.cjs after npm ci. No native modules are loaded.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS}
}).outputText, f);
require.extensions['.gif'] = require.extensions['.png'] = (m, f) => { m.exports = f; };
const { INITIAL_STATE: initial } = require('../src/types');
const { library, guides, pictures } = require('../src/library');
const { demoFor } = require('../src/gifs');
const { savePartial, resumeSession, projected, finishSession } = require('../src/sessions');
const { id, curIdx, setsFor, viewOnly, repsVal } = require('../src/logic');
const { DAYS } = require('../src/data');

const groups = library(initial);
const names = new Set();
for (const {items} of groups) {
  let alternatives = false;
  for (const {name, days} of items) {
    names.add(name);
    if (!days.length) alternatives = true;
    else assert.ok(!alternatives, name);
    for (const field of ['target','setup','move','avoid']) assert.ok(guides[name]?.[field]?.trim(), name);
    if (!pictures[name]) assert.notEqual(demoFor(name).kind,'none',name);
  }
}
assert.equal(names.size,161);
const key = id(1,0);
const changed = library({...initial,prog:{[key]:{sub:'Chin-up'}}});
assert.ok(changed.find(x=>x.group==='BACK').items.find(x=>x.name==='Chin-up').days.includes(1));
const meta = {teacher:true,note:'  Latihan bareng  '};
assert.equal(savePartial(initial,1,meta,5),initial);
const active = {...initial,prog:{[key]:{sets:2,kgs:[10,12],reps:[8,6]}}};
const timed = {...active,timerId:'1-9'};
assert.equal(savePartial(timed,1,meta,5),timed);
assert.ok(viewOnly(active,2));
const paused = savePartial(active,1,meta,5);
assert.equal(viewOnly(paused,2),'');
assert.equal(paused.hist.length,0);
assert.equal(paused.streak,0);
for (let i=0;i<2;i++) {
  const preview = projected(paused);
  assert.equal(preview.hist.length,1);
  assert.equal(preview.hist[0].sets,2);
  assert.equal(preview.hist[0].reps,14);
  assert.equal(preview.hist[0].vol,152);
  assert.equal(Object.values(preview.kgHist)[0].pts[0][1],12);
}
const other = {...paused,day:2,prog:{...paused.prog,[id(2,0)]:{sets:1}}};
assert.equal(resumeSession(other,1),other);
const both = savePartial(other,2,{teacher:false,note:''},6);
const resumed = resumeSession(both,1);
assert.equal(resumed.day,1);
assert.equal(curIdx(resumed),0);
assert.equal(repsVal(resumed,key),6);
assert.equal(finishSession(resumed,7),resumed);
const prog = {...resumed.prog,[key]:{...active.prog[key],sets:setsFor(resumed,1,0)}};
assert.notEqual(curIdx({...resumed,prog}),0);
DAYS[0].exs.forEach((_,i)=>{prog[id(1,i)]={...prog[id(1,i)],sets:setsFor(resumed,1,i)};});
const done = finishSession({...resumed,prog},9);
assert.equal(done.hist.length,1);
assert.equal(done.hist[0].comment.note,'Latihan bareng');
assert.equal(done.streak,1);
assert.equal(finishSession(done,10),done);
assert.equal(projected(done).hist.length,2);
assert.equal(projected(done).hist.filter(x=>x.partial).length,1);
console.log('Guide coverage, program ordering, actual sets, notes, day locks, resume, automatic advance and streak passed.');

// Run with node tests/seven.cjs after npm ci. No native modules are loaded.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {
  compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS}
}).outputText, f);
require.extensions['.gif'] = require.extensions['.png'] = (m, f) => { m.exports = f; };
const { INITIAL_STATE: initial } = require('../src/types');
const { library, guides, pictures, labels } = require('../src/library');
const { demoFor } = require('../src/gifs');
const { savePartial, resumeSession, projected, finishSession } = require('../src/sessions');
const { id, curIdx, setsFor, viewOnly, repsVal } = require('../src/logic');
const { DAYS } = require('../src/data');

const groups = library(initial);
const {levels,recordLSit}=require('../src/lsit');
const names = new Set();
for (const {items} of groups) {
  let alternatives = false;
  for (const {name, days} of items) {
    names.add(name);
    if (!days.length) alternatives = true;
    else assert.ok(!alternatives, name);
    for (const field of ['target','setup','move','avoid']) assert.ok(guides[name]?.[field]?.trim(), name);
    if (!pictures[name] && !levels.some(l=>l.name===name)) assert.notEqual(demoFor(name).kind,'none',name);
  }
}
assert.equal(names.size,165);
assert.deepEqual(Object.values(labels), ['Shoulders','Chest','Back','Legs','Biceps','Triceps','Core','Balance']);
for (const [name, guide] of Object.entries(guides)) {
  for (const text of Object.values(guide)) {
    assert.doesNotMatch(text, /\b(dan|atau|lalu|dengan|tangan|kaki|bahu|dada|otot|tubuh|siku|beban|punggung|tahan|perlahan)\b/i, name);
  }
}
assert.deepEqual(require('../src/content').cnFor('Pull up'), ['引体向上', 'Yǐntǐ xiàngshàng']);
console.log('English guide checks and Mandarin exercise name passed.');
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

const {closePartial}=require('../src/sessions');
const d4={...initial,day:4,streak:3,prog:{[id(4,0)]:{sets:1,kgs:[10],reps:[8]}}};
const locked=closePartial(d4,4,meta,10);
assert.equal(locked.day,5);
assert.equal(locked.doneDays[4],true);
assert.equal(locked.streak,3);
assert.equal(locked.hist.length,1);
assert.equal(locked.hist[0].comment.teacher,true);
assert.equal(locked.hist[0].sets,1);
assert.equal(locked.hist[0].details.length,DAYS[3].exs.length);
assert.equal(locked.hist[0].details.filter(x=>x.values.length).length,1);
assert.ok(viewOnly(locked,4));
assert.equal(viewOnly(locked,5),'');
assert.equal(projected(locked).hist.length,1);
assert.equal(resumeSession(locked,4),locked);
assert.equal(closePartial(locked,4,meta,11),locked);
assert.equal(closePartial({...d4,doneDays:{1:true,2:true,3:true,5:true,6:true,7:true}},4,meta,12).tab,'progress');
console.log('Locked day 4 advances to 5, no streak, no duplicate or reopened rows.');

const complete={...done,weekStart:1};
const bonus=recordLSit(complete,1,9,0,12,0);
assert.equal(bonus.streak,done.streak);
assert.equal(bonus.hist[0].sets,done.hist[0].sets);
assert.equal(bonus.holdBest[levels[0].name],12);
assert.equal(recordLSit(bonus,1,9,0,12,0),bonus);
assert.equal(recordLSit(bonus,1,9,1,0,1),bonus);
assert.equal(recordLSit(bonus,1,9,4,1,1),bonus);
assert.equal(recordLSit(locked,4,10,0,10,0),locked);
const full=recordLSit(bonus,1,9,3,5,1);
assert.equal(full.hist[0].lSit.length,2);
assert.equal(full.holdBest[levels[3].name],5);
assert.equal(full.holdBest[levels[0].name],12);
assert.equal(full.skillLv.LSIT,3);
console.log('L-sit optional, independent records and guards passed.');

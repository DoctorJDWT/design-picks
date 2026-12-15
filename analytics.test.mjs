import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { timingSafeEqual } from 'node:crypto';
import { query, summarize, rounds, current } from './analytics.mjs';
import { render } from './report.mjs';
import worker from './ballots.mjs';

crypto.subtle.timingSafeEqual = timingSafeEqual;
const db = new DatabaseSync(':memory:');
db.exec(readFileSync('schema.sql','utf8'));
const page = readFileSync('docs/index.html','utf8');
assert.deepEqual(JSON.parse(page.match(/const pairs=(.*);/)[1]).map(pair=>pair[0]),rounds[current]);
assert.ok(page.includes('workers.dev/v2'));
const insert = db.prepare(`INSERT INTO ballots VALUES (?, ?, ?, ?)`);
insert.run('one','2026-03-01 00:00:00','mixed-v1','SDSDSDSDSD');
insert.run('two','2026-03-01 18:00:00','mixed-v1','SSSSSSSSSS');
insert.run('three','2026-03-02 12:34:56','mixed-v1','TTTTTTTTTT');
insert.run('four','2026-03-02 12:34:56','other','DDDDDDDDDD');
const select = since=>db.prepare(query).all('mixed-v1',since);
const report=summarize(select(''),'mixed-v1');
assert.deepEqual(report.total,[15,5,10]);
assert.deepEqual(report.groups,[[10,0,5],[5,5,5]]);
assert.deepEqual(report.items[1],[1,1,1]);
assert.equal(report.csv.split('\r\n').length,21);
assert.match(render(summarize(select('2026-03-02')),'all',new Date()),/Every vote was a tie/);
assert.match(render(summarize([]),'all',new Date()),/No submissions yet/);
const env={ADMIN_KEY:'fixture',LIMIT:{limit:()=>({success:true})},DB:{prepare:sql=>({bind:(...args)=>({
  all:()=>({results:db.prepare(sql).all(...args)}),run:()=>db.prepare(sql).run(...args)
})})}};
for(const [route,version,votes] of [['v1','mixed-v1','DDDDDDDDDD'],['v2',current,'SSSSSSSSSS']]){
  const id=crypto.randomUUID();
  const body=JSON.stringify({id,votes});
  const headers={'Content-Type':'application/json','Content-Length':String(body.length),Origin:'https://doctorjdwt.github.io'};
  for(let attempt=0;attempt<2;attempt++){
    const response=await worker.fetch(new Request(`https://example.org/${route}`,{method:'POST',headers,body}),env);
    assert.equal(response.status,204);
  }
  assert.equal(db.prepare('SELECT version FROM ballots WHERE id=?').get(id).version,version);
}
const get=(path,password)=>worker.fetch(new Request('https://example.org'+path,{headers:{Authorization:'Basic '+btoa('admin:'+password)}}),env);
for(const path of ['/admin','/admin.csv']){
  assert.equal((await get(path,'wrong')).status,401);
  const response=await get(path,'fixture');
  assert.equal(response.status,200);
  assert.match(response.headers.get('Cache-Control'),/no-store/);
  assert.equal(response.headers.get('Access-Control-Allow-Origin'),null);
}
assert.equal((await get('/admin?days=invalid','fixture')).status,400);
assert.equal((await get('/admin?round=unknown','fixture')).status,400);
const active=await (await get('/admin.csv','fixture')).text();
const legacy=await (await get('/admin.csv?round=mixed-v1','fixture')).text();
assert.match(active,/Pickup code,Component,1,0,0/);
assert.doesNotMatch(active,/Notification switch/);
assert.match(legacy,/Notification switch/);
assert.doesNotMatch(legacy,/Pickup code/);
assert.match(await (await get('/admin?round=mixed-v1&days=7','fixture')).text(),/admin.csv\?round=mixed-v1&amp;days=7/);
console.log('PASS: SQL, version, dates, categories, totals, CSV, empty, ties and access controls');

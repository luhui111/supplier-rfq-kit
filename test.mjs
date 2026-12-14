// Optional local regression tests. Only Node.js built-ins are used.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const {money,amount,order,evaluateQuote,compare,csvCell,csv}=runInNewContext(code+'\n({money,amount,order,evaluateQuote,compare,csvCell,csv})');
const q=order('300, 200, 500');
const rows=[
 ['Sample A','USD','FOB Shenzhen','1.20','80','20','200'],
 ['Sample B','USD','FOB Shenzhen','1.16','160','25','200'],
 ['Sample C','USD','FOB Shenzhen','1.28','0','10','150']
];
const results=rows.map(r=>evaluateQuote(q,r));
const decision=compare(q,results);
assert.equal(decision,'Lowest first-order subtotal · C · USD 1290.00');
assert.equal(q.total,1000);
assert.deepEqual(results.map(r=>amount(r.total)),['1300.00','1345.00','1290.00']);
assert.equal(amount(results[0].each),'1.30');
for(const bad of ['','-2','2,,3','zero','2,0','1.5','2, 3,','1e5'])assert.equal(order(bad),null);
for(const bad of ['','1e6','-1','12.1234567','0.','1,000'])assert.equal(money(bad),null);
assert.equal(amount(money('0.100001')+money('0.099999')),'0.20');
assert.equal(amount(evaluateQuote(order('3'),['a','USD','FOB Ningbo','0.10','1','0','3']).each),'0.433333');
assert.match(compare(q,[results[0],results[0],results[1]]),/A and B/);
for(const [idx,value,reason] of [[1,'EUR',/Currencies/],[2,'EXW Foshan',/Delivery/],[3,'0',/flagged/],[4,'',/flagged/],[5,'',/flagged/],[6,'201',/flagged/],[6,'',/flagged/]]){
 const row=rows[0].slice();row[idx]=value;
 const changed=evaluateQuote(q,row);
 assert.match(compare(q,[changed,results[1],results[2]]),reason);
 if(idx===4||idx===5)assert.equal(changed.total,null);
 if(idx===6&&value)assert.match(changed.issues[0],/design 2\./);
}
for (const payload of ['=1+1','\t+10',' -2','\n@danger','\u200b=foo','＝SUM(A1)','\r\n+cmd'])assert.equal(csvCell(payload).slice(0,2),'"\'');
assert.equal(csvCell('Sample, "quote"'),'"Sample, ""quote"""');
const output=csv(q,rows,results,decision);
assert.equal(output.trim().split('\r\n').length,4);
assert.ok(output.includes('"300 / 200 / 500","1000","1300.00","1.30"'));
assert.equal(/https?:\/\/|\bfetch\(|XMLHttpRequest|localStorage|sessionStorage/.test(html),false);
console.log('PASS · totals, rounding, ties, order splits, MOQ, missing charges, currency, delivery basis, CSV and offline checks');

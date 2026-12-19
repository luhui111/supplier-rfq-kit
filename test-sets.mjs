import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const source=readFileSync(new URL("./sets-or-parts.html",import.meta.url),"utf8");
const code=source.match(/<script id="math">([\s\S]*?)<\/script>/)[1];
const {qty,cents,planRow,compare}=runInNewContext(code+"\n;({qty,cents,planRow,compare})");
for(const x of ["","1e4","-1","0","0.5","1,000","1000001","+3"," 2"])assert.throws(()=>qty(x));
for(const x of ["","-3","1e2","3.200","NaN",".5","100000000","1,000","4."])assert.throws(()=>cents(x));
assert.equal(qty("1000000"),1000000n);
assert.equal(cents("0"),0n);
assert.equal(cents("99999999.99"),9999999999n);
assert.equal(cents("12.5"),1250n);
assert.equal(cents("0.09"),9n);
const run=x=>compare(36n,[6n,6n,5400n],[[1n,12n,3n,5200n],[2n,25n,3n,2400n],[1n,50n,1n,1800n]],1200n,x);
const demo=run(6000n);
assert.equal(demo.whole,33600n);
assert.equal(demo.split,30600n);
assert.equal(demo.delta,3000n);
assert.equal(demo.capacity,36n);
assert.equal(demo.lines[1].spares,3n);
assert.equal(demo.lines[2].spares,14n);
assert.equal(run(9000n).delta,0n);
assert.equal(run(9001n).delta,-1n);
assert.equal(planRow(2n,1n,8n,3n,100n).spares,22n);
assert.equal(planRow(1000000n,1000000n,1n,1n,9999999999n).subtotal,9999999999000000000000n);
for(let i=1;i<=5000;i++){
  const units=i%13+1,pack=i%53+1,min=i%50+1,price=i%123+1;
  const p=planRow(...[i,units,pack,min,price].map(BigInt));
  const count=Math.max(min,Math.ceil(i*units/pack));
  assert.equal(p.packs,BigInt(count));
  assert.equal(p.spares,BigInt(count*pack-i*units));
  assert.equal(p.subtotal,BigInt(count*price));
  assert.equal(p.capacity,BigInt(Math.floor(count*pack/units)));
}
console.log("Sets and parts comparison passed, including 5,000 pack checks.");

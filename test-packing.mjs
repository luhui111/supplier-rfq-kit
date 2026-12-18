// Offline checks. Run with node test-packing.mjs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const html = readFileSync(new URL('packing-list.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/i);
assert.ok(script, 'Missing inline packing calculator');
const calculate = runInNewContext(script[1] + '\n;calculatePacking', {}, {timeout: 2000});
assert.equal(typeof calculate, 'function');

const box = {units:'52', per:'12', l:'50', w:'40', h:'30', kg:'8',
             tailL:'50', tailW:'40', tailH:'15', tailKg:'3'};
const blank = Object.fromEntries(Object.keys(box).map(k => [k,'']));
function close(actual, expected) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= 1e-10 * Math.abs(expected),
            `Expected ${expected}, got ${actual}`);
}
function check(rows, expected) {
  const result = calculate(rows);
  assert.equal(result.ok, true, JSON.stringify(rows));
  assert.equal(result.lines.length, expected.length);
  let count = 0, volume = 0, weight = 0;
  for (const [i, [index, full, tail, cbm, kg]] of expected.entries()) {
    const line = result.lines[i];
    const cartons = full + Number(tail > 0);
    assert.deepEqual([line.index, line.full, line.tail, line.cartons], [index, full, tail, cartons]);
    close(line.cbm, cbm);
    close(line.kg, kg);
    count += cartons;
    volume += cbm;
    weight += kg;
  }
  assert.equal(result.cartons, count);
  close(result.cbm, volume);
  close(result.kg, weight);
}
function reject(rows) {
  const result = calculate(rows);
  assert.equal(result.ok, false, JSON.stringify(rows));
  for (const key of ['cartons','cbm','kg']) {
    assert.ok(result[key] == null, `Invalid input produced a total for ${key}`);
  }
}

const fullOnly = {...box, units:'48', tailL:'', tailW:'', tailH:'', tailKg:''};
const lastOnly = {...box, units:'7', l:'', w:'', h:'', kg:''};
check([box], [[0,4,4,0.27,35]]);
check([fullOnly], [[0,4,0,0.24,32]]);
check([{...box, units:'12'}], [[0,1,0,0.06,8]]);
check([lastOnly], [[0,0,7,0.03,3]]);
check([blank, fullOnly, {}, lastOnly, blank, box],
      [[1,4,0,0.24,32], [3,0,7,0.03,3], [5,4,4,0.27,35]]);
check(Array.from({length:6}, () => ({...box})),
      Array.from({length:6}, (_,i) => [i,4,4,0.27,35]));
check([{...fullOnly, units:'9999999', per:'1', kg:'99999'}],
      [[0,9999999,0,9999999 * 0.06,9999999 * 99999]]);
check([{...fullOnly, units:'999999', per:'999999', l:'99999', w:'1.125', h:'0.5', kg:'0.001'}],
      [[0,1,0,99999 * 1.125 * 0.5 / 1e6,0.001]]);

reject([]);
reject([{}, blank]);
reject(Array.from({length:7}, () => ({...box})));
for (const key of Object.keys(box)) {
  const integer = key === 'units' || key === 'per';
  const tooBig = key === 'units' ? '10000000' : key === 'per' ? '1000000' : '99999.001';
  for (const bad of ['', '0', '-1', '1e3', 'NaN', 'Infinity', '8kg', tooBig, integer ? '1.5' : '1.2345']) {
    reject([fullOnly, {...box, [key]:bad}]);
  }
}

// A fixed seed makes a failing case reproducible. Pack by consuming units
// one carton at a time, independently of the worksheet's quotient formula.
let seed = 1218;
function draw(max) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return 1 + Math.floor(seed / 2**32 * max);
}
for (let trial = 0; trial < 500; trial++) {
  const rows = [], expected = [];
  const length = draw(6);
  for (let i = 0; i < length; i++) {
    let left = draw(500);
    const per = draw(80);
    const row = {units:String(left), per:String(per)};
    for (const key of ['l','w','h','kg','tailL','tailW','tailH','tailKg']) {
      row[key] = (draw(80000) / 1000).toFixed(3);
    }
    let full = 0, tail = 0, cc = 0, kg = 0;
    while (left > 0) {
      if (left >= per) {
        full++;
        cc += row.l * row.w * row.h;
        kg += Number(row.kg);
      } else {
        tail = left;
        cc += row.tailL * row.tailW * row.tailH;
        kg += Number(row.tailKg);
      }
      left -= per;
    }
    rows.push(row);
    expected.push([i,full,tail,cc / 1e6,kg]);
  }
  check(rows, expected);
}
console.log('PASS full and partial cartons, missing data, limits, six lines and 500 seeded packing checks');

// SPDX-License-Identifier: MIT
/*
MIT License

Copyright (c) 2026 kubogit

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// Run with node replay.mjs. Synthetic examples only. Inputs and output are JPY.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const rows=readFileSync(new URL('usage.csv',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1).map(s=>s.split(','));
function replay({price,cap,cache,unit=5.5}) {
 const costPerCall=unit*(1-.8*cache);
 const data=rows.map(([id,n])=>({id,requests:+n,limited:+n>cap,margin:price-Math.round(200+costPerCall*Math.min(+n,cap))}));
 const summary=[data.reduce((s,x)=>s+x.margin,0),data.filter(x=>x.margin<0).length,data.filter(x=>x.limited).length];
 console.table(data);console.log('gross JPY | negative accounts | accounts over cap',...summary);
 return summary;
}
assert.equal(rows.length,12);
assert.deepEqual(replay({price:2980,cap:1500,cache:.2}),[1111,5,0]);
assert.deepEqual(replay({price:3480,cap:800,cache:.4}),[16210,0,3]);

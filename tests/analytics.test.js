const {test}=require('node:test');
const assert=require('node:assert/strict');
const {fitTrend,evaluateTrend,estimateEnergy}=require('../analytics.js');
const start=Date.parse('2026-12-01T12:00:00-03:00'), h=3600000;
const linear=Array.from({length:84},(_,i)=>({ts:new Date(start+i*4*h).toISOString(),value:30-i*.25}));
test('recovers exact linear trend',()=>{const m=fitTrend(linear,'value');assert.ok(Math.abs(m.slope+.0625)<1e-10);assert.ok(Math.abs(m.predict(start+84*4*h)-9)<1e-10)});
test('chronological backtest excludes future and beats persistence on linear data',()=>{const r=evaluateTrend(linear,'value');assert.equal(r.initial,50);assert.equal(r.results.length,34);assert.equal(r.folds,6);assert.ok(r.mae<1e-10);assert.ok(r.baselineMAE>0);assert.equal(r.results[0].ts,linear[50].ts)});
test('integrates power and clips intervals without extrapolation',()=>{const rows=[0,4,8].map((n,i)=>({id:'A',ts:new Date(start+n*h).toISOString(),power:[2,3,99][i],active:true}));const [r]=estimateEnergy(rows,start+2*h,start+12*h);assert.equal(r.kwh,16);assert.equal(r.covered,6);assert.equal(r.running,6)});
test('excludes long gaps',()=>{const rows=[0,8].map(n=>({id:'A',ts:new Date(start+n*h).toISOString(),power:10,active:true}));const [r]=estimateEnergy(rows,start,start+8*h);assert.equal(r.kwh,0);assert.equal(r.covered,0);assert.equal(r.missing,8)});


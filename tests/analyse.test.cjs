const test = require('node:test');
const assert = require('node:assert/strict');
const analyse = require('../analyse.js');
test('5 % exclus, 10 % et 40 % inclus',()=>{
  const values = [1000,1000,1000,1000,500];
  const d = analyse(values,10000);
  assert.equal(d.large,4000);
  assert.equal(d.ok,true);
  assert.equal(analyse([...values,501],10000).ok,false);
  assert.equal(analyse([1001,500],10000).ok,false);
});
test('HHI sur capital investi',()=>{
  assert.equal(analyse([400,400,0],10000).hhi,5000);
  assert.equal(analyse([400,400,0],10000).lines,2);
});

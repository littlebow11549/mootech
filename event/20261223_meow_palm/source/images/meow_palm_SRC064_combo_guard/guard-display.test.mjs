import assert from 'node:assert/strict';
import {createGuardDisplay} from './guard-display.mjs';
const g=createGuardDisplay();
assert.deepEqual(g.sync(0,0),[false,false,false]);
assert.deepEqual(g.sync(1,0),[true,false,false]);
assert.deepEqual(g.sync(2,0),[true,true,false]);
assert.deepEqual(g.sync(3,0),[true,true,true]);
assert.deepEqual(g.sync(2,1),[false,true,true]);
assert.deepEqual(g.sync(1,2),[false,false,true]);
assert.deepEqual(g.sync(2,2),[true,false,true]);
assert.deepEqual(g.sync(1,3),[false,false,true]);
assert.deepEqual(g.sync(1,4),[true,false,false]); // earned and consumed since last UI tick
g.reset();
assert.deepEqual(g.sync(0,0),[false,false,false]);assert.deepEqual(g.sync(1,0),[true,false,false]);
assert.deepEqual(g.sync(0,1),[false,false,false]);
console.log('PASS: 12 assertions; acquisition; left-first spend; replenish; simultaneous gain/spend; reset.');

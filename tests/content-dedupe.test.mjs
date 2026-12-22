import {test} from 'node:test';import assert from 'node:assert/strict';import {newById} from '../src/content-dedupe.ts';
test('existing IDs are skipped without modifying existing data',()=>{const existing=[{id:'a',body:'personal edit'}];assert.deepEqual(newById([{id:'a',body:'replacement'},{id:'b',body:'new'}],existing),[{id:'b',body:'new'}]);assert.equal(existing[0].body,'personal edit')});
test('repeat import is empty',()=>{const pack=[{id:'a'},{id:'b'}];assert.deepEqual(newById(pack,pack),[])});

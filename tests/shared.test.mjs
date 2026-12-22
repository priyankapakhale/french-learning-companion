import test from 'node:test';import assert from 'node:assert/strict';import {mergeShared} from '../src/shared-engine.ts';
test('private overrides and stable IDs survive publishing',()=>{const personal={id:'a',body:'private'};assert.deepEqual(mergeShared([{id:'a',body:'base'}],[{id:'a',body:'shared'},{id:'b',body:'new'}],[personal]),[personal,{id:'b',body:'new'}])});
test('shared updates replace standard content without duplicates',()=>{assert.deepEqual(mergeShared([{id:'a',body:'base'}],[{id:'a',body:'updated'}],[]),[{id:'a',body:'updated'}])});
import {keepPrivateOverrides} from '../src/shared-engine.ts';
test('unmodified starter copies follow publication; edited copies remain',()=>{const starter=[{id:'a',body:'original'},{id:'b',body:'original'}];assert.deepEqual(keepPrivateOverrides([{body:'original',id:'a'},{id:'b',body:'edited'}],starter,[{id:'a',body:'new'},{id:'b',body:'new'}]),[{id:'b',body:'edited'}])});

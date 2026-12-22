import test from 'node:test';import assert from 'node:assert/strict';
import {completedTopics,initialResults,starterItems,preferenceKey} from '../src/account-engine.ts';
import {roadmap,baseline,coverage} from '../src/planner.ts';
const ids=roadmap.map(x=>x[0]);
test('new accounts start at zero with no inherited scores',()=>{assert.equal(coverage(completedTopics({},ids,baseline)),0);assert.deepEqual(initialResults({}),[])});
test('legacy baseline is preserved and explicit changes take precedence',()=>{const data={__legacyAccount:true};assert.equal(coverage(completedTopics(data,ids,baseline)),44);assert.equal(initialResults(data)[0].score,43);assert.equal(coverage(completedTopics({...data,'topic:present':false,'topic:prepositions-de':true},ids,baseline)),39)});
test('starter content excludes mistakes and deduplicates IDs',()=>{assert.deepEqual(starterItems([{id:'a',kind:'lesson'},{id:'b',kind:'mistake'}],[{id:'a',kind:'lesson',body:'expanded'}]),[{id:'a',kind:'lesson',body:'expanded'}])});
test('appearance storage is account scoped',()=>assert.notEqual(preferenceKey('a','theme'),preferenceKey('b','theme')));

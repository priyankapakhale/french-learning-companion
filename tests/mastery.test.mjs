import test from 'node:test';import assert from 'node:assert/strict';import {mastery,targeted,vocabularyQuestions} from '../src/mastery-engine.ts';
const pool=[{id:'a',concept:'verbs'},{id:'b',concept:'verbs'},{id:'c',concept:'nouns'}];const attempt=(id,ok,date='2026-12-22')=>({exerciseId:id,concept:'verbs',accepted:ok,created_at:date});
test('latest errors prioritized ahead of unseen and correct',()=>assert.deepEqual(targeted(pool,[attempt('a',false),attempt('b',true)],[],3).map(x=>x.id),['a','c','b']));
test('repetition alone does not establish strong recall',()=>assert.equal(mastery(Array.from({length:10},()=>attempt('a',true)),[])[0].status,'Limited evidence'));
test('vocabulary excludes nonwords and strips gender annotation',()=>assert.deepEqual(vocabularyQuestions([{id:'x',kind:'word',title:'l’hôpital (m.)',body:'hospital'},{kind:'lesson'}])[0].answers,['l’hôpital']));

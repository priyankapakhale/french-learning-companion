import {test} from 'node:test';import assert from 'node:assert/strict';import {grade,exercises} from '../src/practice-engine.ts';
test('normalization and alternatives',()=>{assert.equal(grade(" ELLE N'AIME PAS. ",['Elle n’aime pas']),'correct');assert.equal(grade('Je regarde la télévision',['Je regarde la télé','Je regarde la télévision']),'correct')});
test('accents and unmatched answers',()=>{assert.equal(grade('a pied',['à pied']),'spelling');assert.equal(grade('Tu vient',['Tu viens']),'review')});
test('bank IDs and answers',()=>{assert.equal(exercises.length,54);assert.equal(new Set(exercises.map(e=>e.id)).size,54);assert.ok(exercises.every(e=>e.answers.length&&e.explanation))});

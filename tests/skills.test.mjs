import {test} from 'node:test';import assert from 'node:assert/strict';import {tasks,modes,skillStats,skillResults} from '../src/skills-engine.ts';
test('all skills have unique valid activities',()=>{assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);for(const m of modes)assert.equal(tasks.filter(t=>t.mode===m).length,4);for(const t of tasks)assert.ok(t.answers?.length||t.checklist?.length);});
test('self checks excluded from exact score',()=>{const rows=[{mode:'writing',kind:'self',score:3,total:3},{mode:'writing',kind:'exact',score:0,total:1}];assert.deepEqual(skillStats(rows,'writing'),{sessions:2,scored:1,score:0,total:1});});
test('skill history isolates tracker keys',()=>{assert.equal(skillResults({'skill:a':{date:'2026-01-01'},'day:x':true}).length,1)});

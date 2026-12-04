import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const here=dirname(fileURLToPath(import.meta.url));
const schema=await readFile(resolve(here,'../database/schema.sql'),'utf8');
test('schema defines all core LearnHub persistence tables',()=>{
 for(const table of ['users','courses','enrollments','modules','module_progress','quiz_questions','quiz_attempts','certificates']) assert.match(schema,new RegExp(`CREATE TABLE IF NOT EXISTS ${table}\\s*\\(`,'i'),`${table} table missing`);
});
test('schema enforces unique accounts, enrollments, progress and certificates',()=>{
 for(const key of ['email','uq_enrollment','uq_user_module','certificate_code','uq_user_certificate']) assert.ok(schema.includes(key),`Expected constraint/index ${key}`);
});

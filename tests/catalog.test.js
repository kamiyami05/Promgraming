import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, tracks, solutions, getLesson } from '../src/data/index.js';
import { parseBackup } from '../src/lib/storage.js';

test('catalog includes all six practical tracks and twelve Foundations lessons', () => {
  const foundation = tracks.find((track) => track.name === 'Computer Science Foundations');
  assert.equal(tracks.length, 7);
  assert.equal(lessons.length, 18);
  assert.equal(foundation.lessons.length, 12);
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, lessons.length);
});

test('every lesson has a clear objective and practical task', () => {
  for (const lesson of lessons) {
    assert.ok(lesson.id, 'lesson ID is required');
    assert.ok(lesson.unit, `${lesson.id} needs a title`);
    assert.ok(lesson.objective, `${lesson.id} needs a learning objective`);
    assert.ok(lesson.task, `${lesson.id} needs a practical task`);
    assert.ok(lesson.assessment, `${lesson.id} needs a self-assessment prompt`);
  }
});

test('each Python lab has runnable starter code and at least three test cases', () => {
  const pythonLessons = lessons.filter((lesson) => lesson.runner === 'python');
  assert.equal(pythonLessons.length, 4);
  for (const lesson of pythonLessons) {
    assert.ok(lesson.starterCode, `${lesson.id} needs starter code`);
    assert.ok(lesson.testCases.length >= 3, `${lesson.id} needs at least three tests`);
    assert.ok(lesson.testCases.every((item) => typeof item.code === 'string' && item.name));
  }
});

test('lesson lookup and reference answers are available for existing exercises', () => {
  assert.equal(getLesson('csf-12-python-csv')?.unit, 'Python: CSV, parser và thông báo lỗi dòng');
  assert.equal(typeof solutions['csf-12-python-csv'], 'string');
  assert.equal(getLesson('missing-lesson'), undefined);
});

test('progress backup accepts the app format and rejects a different format', async () => {
  const valid = { format: 'code-thuc-chien-backup', version: 1, data: { completed: ['csf-01-bits'] } };
  const file = { size: 100, text: async () => JSON.stringify(valid) };
  const restored = await parseBackup(file);
  assert.deepEqual(restored.completed, ['csf-01-bits']);
  await assert.rejects(parseBackup({ size: 100, text: async () => '{"format":"other","version":1,"data":{}}' }), /không đúng định dạng/);
  await assert.rejects(parseBackup({ size: 100, text: async () => '{"format":"code-thuc-chien-backup","version":1,"data":{"completed":"bad"}}' }), /completed/);
  await assert.rejects(parseBackup({ size: 2_000_001, text: async () => '{}' }), /2 MB/);
});

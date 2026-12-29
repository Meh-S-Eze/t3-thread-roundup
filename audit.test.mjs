import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, symlink, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { auditTree } from './audit.mjs';

async function fixture(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'release-audit-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('counts a portable tree and permits ordinary examples', async (t) => {
  const dir = await fixture(t);
  await mkdir(path.join(dir, 'assets'));
  const body = 'localhost t3-thread://example /Users/example/project api_key="your_api_key_here"';
  await writeFile(path.join(dir, 'assets', 'app.js'), body);
  assert.deepEqual(await auditTree(dir), { files: 1, bytes: Buffer.byteLength(body) });
});

test('rejects excluded and unsafe names', async (t) => {
  for (const name of ['.env.production', 'app.js.map', 'profile.local.json', 'foo.bak', '.DS_Store', 'bad:name']) {
    const dir = await fixture(t);
    await writeFile(path.join(dir, name), '');
    await assert.rejects(auditTree(dir), /(?:excluded|unsafe) path/);
  }
});

test('rejects symlinks and case collisions', async (t) => {
  const dir = await fixture(t);
  await symlink('/tmp', path.join(dir, 'link'));
  await assert.rejects(auditTree(dir), /symlink/);
  await rm(path.join(dir, 'link'));
  await writeFile(path.join(dir, 'file'), '');
  // Case-insensitive filesystems cannot create this fixture.
  try { await writeFile(path.join(dir, 'FILE'), '', { flag: 'wx' }); } catch (e) { if (e.code === 'EEXIST') return; throw e; }
  await assert.rejects(auditTree(dir), /colliding path/);
});

test('detects provided identifiers in binary and URI-escaped content without reporting them', async (t) => {
  const dir = await fixture(t);
  const secret = 'private identifier/123';
  const file = path.join(dir, 'asset.bin');
  for (const content of [Buffer.concat([Buffer.from([0, 255]), Buffer.from(secret)]), Buffer.from(encodeURIComponent(secret))]) {
    await writeFile(file, content);
    await assert.rejects(auditTree(dir, { forbidden: [secret] }), (e) => /private identifier/.test(e.message) && !e.message.includes(secret));
  }
});

test('detects concrete personal homes and credential assignments', async (t) => {
  const dir = await fixture(t);
  const file = path.join(dir, 'app.js');
  for (const [body, pattern] of [['/Users/' + 'someperson/project', /personal home path/], ['api_key=' + '"AbCd0123456789xYz987"', /credential assignment/]]) {
    await writeFile(file, body);
    await assert.rejects(auditTree(dir), pattern);
  }
});

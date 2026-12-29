import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildEnvironment, checkSource, upstream, t3Version } from './build.mjs';

test('build ignores inherited routing, external URLs and build flags', () => {
  const result = buildEnvironment({
    VITE_WORK_OUTLINE_PROFILE: 'private profile',
    VITE_T3CODE_RELAY_URL: 'an override',
    T3CODE_WEB_SOURCEMAP: '1',
    NODE_OPTIONS: 'do not inherit',
    T3CODE_BUILT_DEV: '1',
    APP_VERSION: 'unrelated',
  });
  for (const key of ['VITE_WORK_OUTLINE_PROFILE','VITE_T3CODE_RELAY_URL','NODE_OPTIONS','T3CODE_BUILT_DEV'])
    assert.equal(key in result, false);
  assert.equal(result.T3CODE_WEB_SOURCEMAP, '0');
  assert.equal(result.VITE_WORK_OUTLINE_WEB, '1');
  assert.equal(result.APP_VERSION, t3Version);
});

test('wrong revisions fail without changing the checkout', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'outline-source-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: root, env: buildEnvironment(process.env), encoding:'utf8' });
  git('init', '-q');
  git('-c','user.name=Example','-c','user.email=example@example.invalid','commit','-qm','Fixture','--allow-empty');
  writeFileSync(join(root,'sample.txt'), 'keep me');
  assert.throws(() => checkSource(root), new RegExp(upstream));
  assert.equal(readFileSync(join(root,'sample.txt'),'utf8'), 'keep me');
  assert.equal(git('status', '--porcelain').trim(), '?? sample.txt');
});

// Run only against a disposable T3 Code checkout. Nothing here activates a frontend.
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditTree } from './audit.mjs';

export const upstream = '54edf6af83e72fefa86c2977afdd762b9075101c';
export const t3Version = '0.1.18';
export const version = '0.1.4';
const patch = fileURLToPath(new URL('./work-outline.patch', import.meta.url));

export function buildEnvironment(base) {
  return {
    PATH: base.PATH || '/usr/bin:/bin',
    HOME: base.HOME || tmpdir(),
    TMPDIR: base.TMPDIR || tmpdir(),
    LANG: 'en_US.UTF-8',
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_TERMINAL_PROMPT: '0',
    RAYON_NUM_THREADS: '3',
    CI: '1',
    APP_VERSION: t3Version,
    VITE_WORK_OUTLINE_WEB: '1',
    T3CODE_SINGLE_ORIGIN_DEV: '1',
    T3CODE_WEB_SOURCEMAP: '0',
  };
}

export function checkSource(source) {
  const web = path.join(source, 'apps/web');
  const env = buildEnvironment(process.env);
  const git = (...args) => execFileSync('git', args, { cwd: source, env, encoding: 'utf8' }).trim();
  if (git('rev-parse', 'HEAD') !== upstream || git('rev-parse', '--show-prefix') ||
      git('status', '--porcelain', '--untracked-files=normal')) {
    throw new Error('Use a clean disposable checkout at ' + upstream);
  }
  for (const dir of [source, web]) {
    for (const name of readdirSync(dir)) {
      if (/^\.env(?:$|\.)/.test(name) && name !== '.env.example')
        throw new Error('Use a disposable checkout without environment files');
    }
  }
  // Vite copies ignored files in public/ directly into the frontend.
  if (git('ls-files', '--others', '--', 'apps/web/public'))
    throw new Error('Unexpected files in the T3 public asset directory');
  const vp = path.join(web, 'node_modules/.bin/vp');
  if (!existsSync(vp)) throw new Error('Install the pinned web dependencies as described in BUILD.md first');
  const dist = path.join(web, 'dist-work-outline');
  if (existsSync(dist)) throw new Error('Use a fresh checkout to preserve the existing build');
  git('apply', '--check', '--whitespace=error-all', patch);
  return { web, dist, git, env, vp };
}

export async function build(source) {
  const { web, dist, git, env, vp } = checkSource(source);
  git('apply', '--whitespace=error-all', patch);
  execFileSync(vp, ['build', '--outDir', path.basename(dist)], { cwd: web, env, stdio: 'inherit' });
  const info = await auditTree(dist);
  for (const name of ['index.html', 'third-party-licenses.json']) {
    if (!lstatSync(path.join(dist, name)).isFile()) throw new Error('Missing ' + name);
  }
  const manifest = JSON.parse(readFileSync(path.join(dist, 'third-party-licenses.json'), 'utf8'));
  if (!Array.isArray(manifest.entries) || !manifest.entries.length) throw new Error('Missing license entries');
  console.log('Built Thread Roundup', version, 'for T3 Code', t3Version, info);
  console.log('Frontend directory', dist);
  return dist;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 3) throw new Error('Usage: node build.mjs /path/to/clean/t3code');
  await build(path.resolve(process.argv[2]));
}

import { lstat, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// Release staging contains only ordinary files and directories. Report locations and
// categories, never matched content, so a failed audit can safely be shared.
export async function auditTree(root, { forbidden = [] } = {}) {
  const needles = [...new Set(forbidden.filter((s) => typeof s === 'string' && s.length > 0)
    .flatMap((s) => [s, encodeURI(s), encodeURIComponent(s)])
    .map((s) => s.toLowerCase()))].map((s) => Buffer.from(s));
  let files = 0;
  let bytes = 0;
  const seen = new Set();
  const fail = (kind, rel) => {
    const safePath = rel && hasNeedle(Buffer.from(rel)) ? '[redacted path]' : (rel || '.');
    throw new Error(`${kind}: ${JSON.stringify(safePath)}`);
  };
  const hasNeedle = (value) => {
    if (needles.length === 0) return false;
    const lower = Buffer.from(value.toString('latin1').toLowerCase(), 'latin1');
    return needles.some((n) => lower.includes(Buffer.from(n.toString('latin1').toLowerCase(), 'latin1')));
  };
  const inspectName = (rel, name) => {
    const lower = name.toLowerCase();
    if (name === '.' || name === '..' || /[\x00-\x1f\x7f<>:"\\|?*]/u.test(name) ||
        /[. ]$/u.test(name) || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(name)) fail('unsafe path', rel);
    const key = rel.normalize('NFC').toLowerCase();
    if (seen.has(key)) fail('colliding path', rel);
    seen.add(key);
    if (lower === '.git' || lower === '.env' || lower.startsWith('.env.') ||
        lower === 'local.json' || lower === 'profile.local.json' ||
        lower === '.ds_store' || lower === 'thumbs.db' || lower.startsWith('._') ||
        lower.endsWith('.map') || /(?:~|\.bak|\.backup|\.orig|\.swp|\.swo)$/iu.test(name)) fail('excluded path', rel);
    if (hasNeedle(Buffer.from(rel))) fail('private identifier', rel);
  };
  const visit = async (absolute, rel) => {
    const stat = await lstat(absolute);
    if (stat.isSymbolicLink()) fail('symlink', rel);
    if (stat.isDirectory()) {
      for (const name of await readdir(absolute)) {
        const child = rel ? `${rel}/${name}` : name;
        inspectName(child, name);
        await visit(path.join(absolute, name), child);
      }
      return;
    }
    if (!stat.isFile()) fail('nonregular object', rel);
    const data = await readFile(absolute);
    if (hasNeedle(data)) fail('private identifier', rel);
    const content = data.toString('utf8');
    // Recognize concrete home directories while allowing common illustrative paths.
    const homes = content.matchAll(/(?:\/Users\/|\/home\/|[A-Za-z]:\\Users\\)([A-Za-z0-9._-]+)/gu);
    for (const match of homes) {
      // Emscripten uses this literal virtual home for browser-only WASM.
      if (match[0] === '/home/web_user') continue;
      if (!/^(?:user|username|example|your[-_]?user(?:name)?|alice|bob|runner|ubuntu)$/iu.test(match[1])) fail('personal home path', rel);
    }
    // Require a specific credential label and a plausible literal value. Placeholder
    // strings and variable references are intentionally not considered secrets.
    const assignments = content.matchAll(/\b(?:api[_-]?key|access[_-]?token|refresh[_-]?token|client[_-]?secret|password|private[_-]?key)\b\s*[=:]\s*["']([^"'\r\n]{16,})["']/giu);
    for (const match of assignments) {
      if (!/^(?:example|placeholder|your[_ -]|dummy|fake|test|sample|redacted|<|\$|\{|\*)/iu.test(match[1]) && /^[A-Za-z0-9_+\/=.-]+$/u.test(match[1])) fail('credential assignment', rel);
    }
    files++;
    bytes += data.length;
  };
  await visit(root, '');
  return { files, bytes };
}

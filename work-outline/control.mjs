#!/usr/bin/env node
import { mkdir, readFile, open, rename, rm, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const MAX_BYTES = 200 * 1024;
const dir = process.env.WORK_OUTLINE_DATA_DIR || dirname(fileURLToPath(import.meta.url));
const path = join(dir, "local.json");
const lock = join(dir, ".local.lock");
const fields = new Set(["environmentId", "threadId", "status", "note", "parent", "topic", "links"]);
const statuses = new Set(["open", "waiting", "review", "finished"]);
const key = (x) => JSON.stringify([x.environmentId, x.threadId]);
const isObject = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
function fail(message) {
  throw new Error(message);
}
function string(x, label, max = 512, multiline = false) {
  const controls = multiline
    ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/
    : /[\u0000-\u001f\u007f]/;
  if (typeof x !== "string" || !x.trim() || x.length > max || controls.test(x))
    fail(`Invalid ${label}`);
}
function ref(x, label) {
  if (!isObject(x) || Object.keys(x).some((k) => !["environmentId", "threadId"].includes(k)))
    fail(`Invalid ${label}`);
  string(x.environmentId, `${label}.environmentId`);
  string(x.threadId, `${label}.threadId`);
}
function validateEntry(e, partial = false) {
  if (!isObject(e) || Object.keys(e).some((k) => !fields.has(k))) fail("Invalid entry fields");
  string(e.environmentId, "environmentId");
  string(e.threadId, "threadId");
  if ("status" in e && !(partial && e.status === null) && !statuses.has(e.status))
    fail("Invalid status");
  for (const name of ["note", "topic"]) {
    if (name in e && !(partial && e[name] === null))
      string(e[name], name, name === "note" ? 10000 : 512, name === "note");
  }
  if ("parent" in e && e.parent !== null && !(partial && e.parent === "auto"))
    ref(e.parent, "parent");
  if ("links" in e && !(partial && e.links === null)) {
    if (!Array.isArray(e.links) || e.links.length > 200) fail("Invalid links");
    const seen = new Set();
    for (const link of e.links) {
      ref(link, "link");
      if (seen.has(key(link))) fail("Duplicate link");
      seen.add(key(link));
    }
  }
}
function validateEntries(entries, partial = false) {
  if (!Array.isArray(entries) || entries.length > 2000) fail("Invalid entries");
  const seen = new Set();
  for (const entry of entries) {
    validateEntry(entry, partial);
    const id = key(entry);
    if (seen.has(id)) fail("Duplicate entry");
    seen.add(id);
  }
  if (!partial) {
    const byId = new Map(entries.map((e) => [key(e), e]));
    for (const entry of entries) {
      const visited = new Set();
      let current = entry;
      while (current) {
        const id = key(current);
        if (visited.has(id)) fail("Parent loop");
        visited.add(id);
        current = current.parent && byId.get(key(current.parent));
      }
    }
  }
}
function parseData(raw) {
  if (Buffer.byteLength(raw) > MAX_BYTES) fail("Data exceeds 200 KB");
  const data = JSON.parse(raw);
  if (
    !isObject(data) ||
    data.version !== 1 ||
    Object.keys(data).some((k) => !["version", "entries"].includes(k))
  )
    fail("Invalid data schema");
  validateEntries(data.entries);
  return data;
}
async function load() {
  try {
    const info = await stat(path);
    if (info.size > MAX_BYTES) fail("Data exceeds 200 KB");
    return parseData(await readFile(path, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return { version: 1, entries: [] };
    throw err;
  }
}
async function stdin() {
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > MAX_BYTES) fail("Input exceeds 200 KB");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}
async function apply() {
  const updates = JSON.parse(await stdin());
  validateEntries(updates, true);
  await mkdir(dir, { recursive: true });
  try {
    await mkdir(lock);
  } catch (err) {
    if (err.code === "EEXIST")
      fail("Another update is in progress or the lock requires manual recovery");
    throw err;
  }
  let temp;
  try {
    const data = await load();
    const entries = new Map(data.entries.map((e) => [key(e), e]));
    for (const update of updates) {
      const id = key(update);
      const entry = {
        ...(entries.get(id) || {}),
        environmentId: update.environmentId,
        threadId: update.threadId,
      };
      for (const name of ["status", "note", "parent", "topic", "links"]) {
        if (!(name in update)) continue;
        if (
          (name === "parent" && update[name] === "auto") ||
          (name !== "parent" && update[name] === null)
        )
          delete entry[name];
        else entry[name] = update[name];
      }
      entries.set(id, entry);
    }
    data.entries = [...entries.values()];
    validateEntries(data.entries);
    const output = `${JSON.stringify(data, null, 2)}\n`;
    if (Buffer.byteLength(output) > MAX_BYTES) fail("Data exceeds 200 KB");
    temp = join(dir, `.local-${randomUUID()}.tmp`);
    const file = await open(temp, "wx", 0o600);
    try {
      await file.writeFile(output);
      await file.sync();
    } finally {
      await file.close();
    }
    await rename(temp, path);
    temp = undefined;
    process.stdout.write(output);
  } finally {
    if (temp) await rm(temp, { force: true });
    await rm(lock, { recursive: true, force: true });
  }
}
try {
  if (process.argv.length !== 3 || !["list", "apply"].includes(process.argv[2]))
    fail("Usage: node control.mjs list|apply");
  if (process.argv[2] === "list")
    process.stdout.write(`${JSON.stringify(await load(), null, 2)}\n`);
  else await apply();
} catch (err) {
  process.stderr.write(`work-outline: ${err.message}\n`);
  process.exitCode = 1;
}

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const cli = join(dirname(fileURLToPath(import.meta.url)), "control.mjs");
const a = { environmentId: "env", threadId: "a" };
const b = { environmentId: "env", threadId: "b" };
async function fixture(t) {
  const dir = await mkdtemp(join(tmpdir(), "work-outline-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const run = (command, input) =>
    spawnSync(process.execPath, [cli, command], {
      env: { ...process.env, WORK_OUTLINE_DATA_DIR: dir },
      input: input === undefined ? undefined : JSON.stringify(input),
      encoding: "utf8",
    });
  return { dir, run };
}

test("list starts empty; apply merges and clears fields without affecting other entries", async (t) => {
  const { run } = await fixture(t);
  assert.deepEqual(JSON.parse(run("list").stdout), { version: 1, entries: [] });
  let result = run("apply", [
    {
      ...a,
      status: "waiting",
      note: "resume\nnext step",
      parent: null,
      topic: "group",
      links: [b],
    },
    b,
  ]);
  assert.equal(result.status, 0, result.stderr);
  result = run("apply", [
    { ...a, status: "review", note: null, parent: "auto", topic: null, links: null },
  ]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(run("list").stdout).entries, [{ ...a, status: "review" }, b]);
  result = run("apply", [{ ...a, parent: null }]);
  assert.equal(JSON.parse(result.stdout).entries[0].parent, null);
});

test("rejects invalid updates and cycles without changing existing data", async (t) => {
  const { dir, run } = await fixture(t);
  assert.equal(run("apply", [a, { ...b, parent: a }]).status, 0);
  const before = await readFile(join(dir, "local.json"), "utf8");
  for (const input of [
    [{ ...a, parent: b }],
    [a, a],
    [{ ...a, status: "bogus" }],
    [{ ...a, links: [b, b] }],
    [{ ...a, extra: true }],
    [{ ...a, note: "x".repeat(10001) }],
    [{ ...a, parent: { ...b, extra: 1 } }],
  ]) {
    const result = run("apply", input);
    assert.notEqual(result.status, 0);
    assert.equal(await readFile(join(dir, "local.json"), "utf8"), before);
  }
});

test("refuses corrupt data and oversized input, preserving the file", async (t) => {
  const { dir, run } = await fixture(t);
  const path = join(dir, "local.json");
  const bad = JSON.stringify({ version: 1, entries: [a, a] });
  await writeFile(path, bad);
  assert.notEqual(run("list").status, 0);
  assert.notEqual(run("apply", [b]).status, 0);
  assert.equal(await readFile(path, "utf8"), bad);
  assert.notEqual(run("apply", [{ ...a, note: "x".repeat(205000) }]).status, 0);
});

test("lock prevents a concurrent writer from overwriting data", async (t) => {
  const { dir, run } = await fixture(t);
  assert.equal(run("apply", [a]).status, 0);
  await mkdir(join(dir, ".local.lock"));
  const result = run("apply", [b]);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /lock|progress/);
  assert.deepEqual(JSON.parse(run("list").stdout).entries, [a]);
});

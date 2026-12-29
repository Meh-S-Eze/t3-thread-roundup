# Optional project notes

Work Outline works without this helper. For personal review labels, a pinned note or an explicit parent override, copy `control.mjs` to `work-outline/control.mjs` in the project that holds your Master chat. The helper uses only Node's standard library.

Keep `work-outline/local.json`, `work-outline/.local.lock/` and `work-outline/.local-*.tmp` out of version control. The JSON file can contain private IDs and notes. Anyone with access to that project may be able to read it.

From the Master project root, list the current records with `node work-outline/control.mjs list`. For a change, pipe a JSON array to `node work-outline/control.mjs apply`. Use exact T3 environment and thread IDs. The example uses fictional identifiers.

```json
[
  {
    "environmentId": "studio",
    "threadId": "foldout",
    "status": "review",
    "note": "Decide whether to include the lake inset.",
    "parent": { "environmentId": "studio", "threadId": "guide" }
  }
]
```

Each entry patches just the supplied fields. A status can be `open`, `waiting`, `review` or `finished`. Set `status` or `note` to `null` to clear it. A `null` parent puts a thread at the top level. A parent of `"auto"` restores detected ancestry. Cycles are rejected. Make a private backup before changing an existing file. Use **Refresh master notes** in the outline to reload the result.

The helper updates local display metadata only. Native moves, renames, snoozes and other T3 actions use T3's own controls or an authorized agent. Selecting a Master does not install the helper or give it project instructions automatically.

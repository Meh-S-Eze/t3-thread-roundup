# Build the frontend

The v0.1.3 downloadable ZIP is ready for T3 Code desktop 0.1.18. These steps are for readers who want to inspect the source, run the tests or build the same frontend themselves.

## Inputs

- T3 Code **0.1.18**, pinned to [54edf6af83e72fefa86c2977afdd762b9075101c](https://github.com/pingdotgg/t3code/commit/54edf6af83e72fefa86c2977afdd762b9075101c).
- Node **26.15.1**, pnpm **12.26.0** and Git. The commands use a macOS or Linux shell.
- The v0.1.3 source directory, including `work-outline.patch`. Read it before applying it. The patch covers the web client, settings and tests. It leaves the server and its protocols unchanged.

## Build in a disposable checkout

Run these commands from the Work Outline source directory. Keep the upstream checkout outside this directory.

```sh
node --test audit.test.mjs build.test.mjs work-outline/control.test.mjs
git clone --no-checkout https://github.com/pingdotgg/t3code.git ../t3code-build
git -C ../t3code-build checkout --detach 54edf6af83e72fefa86c2977afdd762b9075101c
(cd ../t3code-build && pnpm --filter @t3tools/monorepo --filter @t3tools/web... --filter @t3tools/oxlint-plugin-t3code... install --frozen-lockfile --ignore-scripts)
node build.mjs ../t3code-build
```

The builder checks the commit, clean working tree, environment files and public assets before applying the patch. It runs the pinned web build with the outline enabled, excludes source maps and audits the output. It leaves the patch applied. Use another clean checkout to build again.

Choose `../t3code-build/apps/web/dist-work-outline` from **View → Use Custom Frontend…**. Keep it in a stable location. T3 reads code from that directory again at startup. Move a copy into a folder you control if you plan to remove the checkout.

## Check the changes

From the patched checkout, run the focused suite. Chromium tests use the project's Playwright setup. Install its browser first if needed.

```sh
cd ../t3code-build
export CI=1 VITE_WORK_OUTLINE_WEB=1
(cd packages/client-runtime && ../../node_modules/.bin/vp test run src/state/threadGroups.test.ts src/state/threadSort.test.ts)
cd apps/web
../../node_modules/.bin/vp test run src/components/outline/*.test.ts src/components/AppSidebarLayout.workWeb.test.ts src/components/Sidebar.logic.test.ts src/components/Sidebar.drag.test.ts src/components/threadActionMenu.logic.test.ts src/components/settings/settingsSearch.test.ts --maxWorkers 1
../../node_modules/.bin/vp test run src/components/outline/*.browser.test.tsx src/components/AppSidebarLayout.workWeb.browser.test.tsx src/components/ui/toast.browser.test.tsx --maxWorkers 1
../../node_modules/.bin/vp test run src/components/Sidebar.browser.test.tsx -t 'keeps the Group Coordinator above|promotes a nested chat locally' --maxWorkers 1
VITE_WORK_OUTLINE_WEB=0 ../../node_modules/.bin/vp test run src/components/Sidebar.browser.test.tsx src/components/Sidebar.logic.browser.test.tsx --maxWorkers 1
```

## Release checks

Build in an isolated checkout, inspect the patch and the generated files, and test with fictional projects. The audit catches common packaging mistakes. It cannot establish that arbitrary dependencies or screenshots are trustworthy. Only distribute a reviewed build. Include the upstream notice and the complete third-party manifest. Keep any local workspaces, histories, preferences and notes private.

Download both release ZIPs and the checksum file into the same folder before running the command below. The checksum identifies a particular ZIP. A new build can have a different checksum even from the same source. Verify against the checksums distributed with your release.

```sh
shasum -a 256 -c SHA256SUMS.txt
```

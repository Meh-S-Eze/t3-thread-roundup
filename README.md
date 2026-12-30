# Work Outline for T3 Code

Keep a list of projects open beside your chat. Check conversations from different groups, choose **Ask about selection**, and ask one question about all of them in the **Global Coordinator**.

[Download the v0.1.3 desktop preview](https://github.com/Meh-S-Eze/t3-work-outline/releases/tag/v0.1.3) · [Picture guide](docs/guide.md) · [Build from source](BUILD.md)

## New in v0.1.3

**Drag a group to put it where you want it.** Open **All work** at the top of the outline and clear search. Drag a group name and release at the blue line. In this example, dropping **Studio** over a chat in **Field guide** moves Studio below the whole group. Click a name to open its Group Coordinator.

[![Studio being dragged below Field guide. The blue line is under the last chat.](docs/reorder.png)](docs/guide.md#reorder-groups)

## Try it with two threads

1. Check **Trail map and route notes** and **Cover illustration** in this example. The bar at the bottom confirms two threads across two groups.
2. Click **Ask about selection**. T3 opens your Global Coordinator on the right and adds both links to the draft. It keeps any text, files and links already there. The checks clear once the links are in place.
3. Ask a question, remove either link if you like, then press **Send**. Nothing goes to the selected chats.

[![Two checks in different groups and Ask about selection at the foot of the sidebar](docs/outline.png)](docs/outline.png)

[![The same two chats linked in an editable Global Coordinator draft](docs/selection.png)](docs/selection.png)

## Install the preview

This v0.1.3 build targets **T3 Code desktop 0.1.18**. Other versions are unverified. A custom frontend can access connected environments and run commands with your permissions. Use a build and folder you trust.

1. Download `Work-Outline-v0.1.3-t3-0.1.18.zip` from the [preview release](https://github.com/Meh-S-Eze/t3-work-outline/releases/tag/v0.1.3). You can [check its SHA-256](BUILD.md#release-checks) before extracting it.
2. Extract the ZIP somewhere you can leave it. Open `START-HERE.html` for the offline guide.
3. In T3 Code, choose **View → Use Custom Frontend…**. Select the extracted **dist** folder containing **index.html**. Read the trust prompt before choosing **Trust and Use**. The window reloads.
4. Turn on **Settings → Labs → Thread groups** on the environments you plan to use. Create groups and add chats in **Threads**.
5. Choose **Set up Global Coordinator**. Select an existing project chat and click **Use as Global Coordinator**. This client remembers that choice. The sliders button lets you change or disconnect it. Existing bindings, chat titles and history stay intact.

Choose the same coordinator on each client to share group chats. Moving it to another project does not migrate existing Group Coordinators. If a group reports a project mismatch, reconnect its original project. Restore archived coordinators in T3.

**Upgrading from v0.1.2?** Extract v0.1.3 to a separate folder. Save unsent work, then select the new **dist** folder from **View → Use Custom Frontend…**. Your existing coordinator and sidebar preferences carry over on this client. Keep the old folder to switch back.

**Switch views** with **Threads** and **Work outline** at the top of the sidebar. To unload the custom frontend, choose **View → Restore Bundled Frontend** before moving or deleting its folder. You can also use this fallback if a T3 update causes problems.

## Pick the right conversation

- **One thread** opens when you click its title.
- **One group** opens its Group Coordinator when you click the group name. The first click can create a chat in the Global Coordinator’s project using its model and permissions. A new coordinator starts with an editable catch-up question. The arrow beside the group just folds or expands the list.
- **Across groups** you can open the Global Coordinator above the list or use **Ask about selection** to bring specific links with you. The same T3 composer handles every draft.

When sending in a Group Coordinator, checked chats in that group become links. With nothing checked, no links are added. Checks stay selected for follow-ups until cleared. An outside or unavailable selection shows a warning. **Skip for this message** keeps the checks for later. **Clear selection** removes them. Links you add directly take precedence.

## Organize work

- **All work** keeps your order when a thread starts working or gets a reply. Search and filters narrow the visible rows. Checking a group or branch includes matching rows even when folded. Earlier checks stay selected across filters.
- [Reorder groups](docs/guide.md#reorder-groups) within the pinned or unpinned section. Work Outline saves the order on this device. The **Threads** sidebar keeps its own order.
- Click a dot to focus on a branch. In **All work**, clear the search and drag a row to the line between siblings to reorder it locally. **Show at group level** and **Restore nesting** change its placement on this client. Dropping a branch onto another group prepares a move request you can review before sending.
- Use **Mark as read** or **More** for eligible read and pin actions. Those controls change T3 immediately. Right-click a title for its regular menu. **Settle group** includes the active Group Coordinator and active members, including rows hidden by a filter. Review the count first.
- The [optional helper](work-outline/NOTES.md) stores project-specific review labels and parent choices. The outline reads optional private metadata from `work-outline/local.json` in the coordinator project. Basic navigation and chat work without it.

## Keep in-app notifications visible

In **Settings → General → Notifications**, turn on **Keep notifications visible until dismissed**. Automatic dismissal is the default. This client remembers the setting across reloads in both sidebar views. Use **×** to dismiss one popup or **Clear all** to dismiss the visible stack. Scroll to older items. Time-sensitive actions can expire and T3 can still remove a notification when its work is resolved. The switch leaves OS notifications alone.

Independent project. T3 Code is copyright 2026 T3 Tools Inc. The [upstream MIT notice](LICENSE.t3code.txt) is included. The desktop ZIP includes the web build’s third-party notices in `dist/third-party-licenses.json`.

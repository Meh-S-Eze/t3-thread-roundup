# Thread Roundup for T3 Code

Which fix can you close? Which one still needs a test? Check two chats in **Roundup** and ask your **Global Coordinator**. T3 opens the conversation beside the sidebar.

[Desktop preview v0.1.4](https://github.com/Meh-S-Eze/t3-thread-roundup/releases/tag/v0.1.4) · [Install](#install-the-preview) · [Coordinator prompts](docs/prompts/README.md) · [Picture guide](docs/guide.md) · [Build from source](BUILD.md)

[![The Global Coordinator recommends closing the bookshop checkout fix and holding the recorder beta. Both chats are checked again for a follow-up.](docs/hero.png)](docs/hero.png)

In this fictional example, two clicks on **Pay** produced one order and one charge. The recorder still switched microphones after an upgrade. The two checks shown above are for a follow-up. Checking a box never sends a message.

## Try it with two threads

Use any two chats you want to compare. Here’s how it works in the screenshot.

1. Check **Mac upgrade test** in **Recorder app** and **Checkout fix** in **Bookshop website**. The bar at the bottom shows **2 threads selected across 2 groups**.
2. Choose **Ask about selection**. T3 opens the Global Coordinator, adds both links to the draft and clears the checks. Existing draft text, attachments and links stay in place.
3. Edit the question or remove a link. Press **Send** when ready. Only the Global Coordinator receives the message. You decide whether to settle the work.

[See the checks](docs/outline.png) → [Review the unsent draft](docs/selection.png) → [Read the reply](docs/result.png)

## Install the preview

This build targets **T3 Code desktop 0.1.18**. Other versions are unverified. A custom frontend can access connected environments and run commands with your permissions. Use a build and folder you trust.

1. Download `Thread-Roundup-v0.1.4-t3-0.1.18.zip` from the [preview release](https://github.com/Meh-S-Eze/t3-thread-roundup/releases/tag/v0.1.4). You can [verify the checksum](BUILD.md#release-checks) before extracting it.
2. Extract the ZIP to a folder you can leave in place. Open `START-HERE.html` for the offline guide.
3. Save unsent work. In T3 Code, choose **View → Use Custom Frontend…** and select the extracted **dist** folder containing **index.html**. Review the trust prompt before choosing **Trust and Use**. The window reloads.
4. Turn on **Settings → Labs → Thread groups** on the environments you use. Create groups and add chats in **Threads**.
5. Switch to **Roundup**. Choose **Set up Global Coordinator**, select an existing project chat and click **Use as Global Coordinator**. Use the sliders beside its name to change or disconnect it.
6. [Set up the coordinator prompts](docs/prompts/README.md). Paste the [Global prompt](docs/prompts/global.md) or [Group prompt](docs/prompts/group.md) into the relevant chat, or use the [shared project template](docs/prompts/project-instructions.md).

**Already installed v0.1.4?** The prompts were added to GitHub after both ZIPs shipped. You can use them with your current build. Roundup routes questions and links. The agent needs instructions and T3 tool access to review other chats.

**Upgrading from v0.1.3?** Keep the old folder and extract the new ZIP separately. Select the new **dist** folder as in step 3. The sidebar now says **Roundup**. Your existing coordinator, group order and sidebar preferences carry over on this client. No project or chat needs renaming.

To switch sidebars, choose **Threads** or **Roundup**. To switch builds, choose the previous **dist** folder. To return to T3’s bundled frontend, choose **View → Restore Bundled Frontend** before moving or deleting the active folder.

## Pick the right conversation

| What you want | Where to click |
| --- | --- |
| Read or reply to one chat | Click its title. |
| Ask about one group across work projects | Click the group name to open its **Group Coordinator**. Use the arrow to fold or expand. |
| Compare projects | Check chats and choose **Ask about selection**, or open the **Global Coordinator** directly. |

Opening a group for the first time can create a chat in the Global Coordinator’s project using its model and permissions. Its starter question waits for you to send it. Choose the same Global Coordinator on other devices to share group chats. If you move it to another project, existing Group Coordinators stay in their original project. Reconnect that project to resolve a mismatch.

In a [Group Coordinator](docs/guide.md#ask-in-one-group), **Send** adds links to checked group chats while Roundup is open. Thread links already in your message take precedence. The checks stay selected for follow-ups. Use **Clear selection** when you finish.

## Organize work

- **All work** keeps your order as replies arrive. A gray number shows branch size. A badge like **2 unread** counts unread chats. [Read the counts](docs/guide.md#read-the-counts).
- Click a dot to [focus a branch](docs/guide.md#focus-a-branch). In **All work**, [drag a group](docs/guide.md#reorder-groups) or a thread to change the order on this device.
- Right-click a chat for its regular menu. **Mark as read** and the actions in **More** take effect immediately. [Settle group](docs/guide.md#settle-or-reopen) includes active chats hidden by filters.
- The [optional helper](work-outline/NOTES.md) stores review labels and parent choices in `work-outline/local.json` in the coordinator project. Basic navigation and chat work without it.

## Keep in-app notifications visible

In **Settings → General → Notifications**, turn on **Keep notifications visible until dismissed**. Automatic dismissal is the default. Both sidebars use this client’s setting. Use **×** to dismiss one popup or **Clear all** for the visible stack. Timed actions can expire, and T3 can remove resolved notifications. System notifications keep their own settings.

Independent project. T3 Code is copyright 2026 T3 Tools Inc. The [upstream MIT notice](LICENSE.t3code.txt) is included. The desktop ZIP includes the web build’s third-party notices in `dist/third-party-licenses.json`.

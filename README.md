# Work Outline for T3 Code

See your projects and keep chatting in the same window. Open one conversation, ask what changed across a group, or check just the threads you want to compare.

**Preview 0.1.1** · For T3 Code desktop **0.1.18** · Unofficial, English outline controls

![The Field guide overview alongside a nested outline. Print layout and Export to web are checked in two groups. The left box says Draft in Master.](docs/outline.png)

[Open at full size (2048 × 1280)](docs/outline.png) · Fictional projects in a simulated T3 session.

The box on the left always drafts in **Master**. Here, **Print layout** and **Export to web** are checked in different groups so you can ask what’s blocking both releases. The chat on the right is **Field guide · Overview**. Type there to ask about that group.

**Field guide** is a T3 group. Its two chat bubbles open the overview for all seven conversations. **Offline maps** is one of those conversations. Its single bubble opens that chat, and its arrow reveals three related threads. The group still contains the other conversations, including **Print layout** and **Photo credits**.

![Close-up of the outline showing a group with a parent thread, status badges, pinned conversations, and checkboxes.](docs/outline-detail.png)

The colored badges summarize activity below each heading. A blue **Unread** marks a reply to catch up on. Green **Working** marks a run in progress. Orange **Stopped** means a run ended early. A pin marks a pinned chat. The thin bar shows how the threads split across states, including quiet threads in gray.

## Try it

1. Get `Work-Outline-v0.1.1-t3-0.1.18.zip` from [Releases](https://github.com/Meh-S-Eze/t3-work-outline/releases/tag/v0.1.1). Check its SHA-256 against `SHA256SUMS.txt`, then extract the ZIP somewhere you can leave it.
2. In T3 Code desktop, choose **View → Use Custom Frontend… → Browse…**. Select the extracted `Work-Outline/dist` folder containing `index.html`.
3. Review the trust prompt. Choose **Trust and Use** only if you trust this build and anyone who can edit that folder. A custom frontend can read your conversations, access connected environments and run commands with your permissions.
4. Open a thread by title. Use **Threads** to reach the familiar sidebar and **Outline** to come back. You can start here without configuring anything else.

No separate server, account, build step or backend installation is needed for the release ZIP. To switch back, choose **View → Restore Bundled Frontend** before moving or deleting the folder. Your T3 conversations and any changes you made in them remain.

## Ask Master or a group

Turn on **Settings → Labs → Thread groups** on the relevant T3 environments. Use **Threads** to arrange real groups. Create a dedicated ordinary chat in a project on the machine you want to coordinate from. Pick its model and permissions deliberately. Use a project whose instructions make sense across your work.

Click **Set up Master**, find the chat by title, project or machine, and choose **Use as Master**. This saves three IDs on this client. Use the sliders beside **Master** to change or disconnect it. Disconnecting keeps your chats.

![Choosing an existing project chat as Master](docs/master.png)

- **Group names** open an overview when Master is connected. The first visit can create a real T3 chat in Master's project on its machine, using its model and permission settings. The starter is editable and waits for you to send it. Later visits reuse the overview.
- **Checkboxes** choose which threads to attach. Select an entire group, a branch, or individual chats from one or more groups.
- **Draft in Master** or Enter in the sidebar opens Master with your question and checked references ready to review. This works the same with zero, one or several groups selected. Nothing is sent until you send the draft.
- **The chat on the right** follows the title you open. Click a group name and ask in its chat to include its active threads. Check threads in that group to narrow the question. Explicit thread links in your message take precedence. The agent needs access to the linked threads.
- **Master** opens the single chat you chose. For a cross-project question, select the relevant threads first. A blank Master chat doesn't automatically have a copy of every conversation.

## Find your place

Use the arrows to fold branches. Click a parent bullet to focus on its branch. Click a title to open the conversation. The outline starts at one third of the window. Drag the divider to save another width on this client, or double-click it to reset. **Fold all** clears the way to open just one group.

In **All work**, clear the search and drag a chat to the blue line above or below a sibling. Its branch moves with it. This order and the fold state stay on the client. Moving between groups or changing a parent prepares a request for Master. Sending that request can change real T3 data.

The outline uses T3's group membership and available thread relationships. It can't infer every relationship from chat text. [Optional personal notes and display parents](work-outline/NOTES.md) let a project add context without changing T3 history.

## Limits and rollback

- This build targets T3 Code **0.1.18**. Other versions are unverified. If a T3 update causes trouble, restore the bundled frontend and wait for a compatible build.
- Pick the same Master on each client if you want to share overview chats. Moving Master to another project doesn't migrate existing overviews. If you see a project mismatch, reconnect the original Master project. Restore an archived overview in T3 before reopening it.
- Work Outline reads the optional `work-outline/local.json` in the Master project. Treat it as private project data. The outline can read thread relationships across your connected environments. Normal T3 provider and tool permissions apply when you send a message.
- Restoring the bundled frontend changes the interface. It leaves native chats, groups, sent messages, project files and client preferences in place.

## Inspect the build

[Build and test instructions](BUILD.md) · [Source patch](work-outline.patch) · [Upstream T3 Code](https://github.com/pingdotgg/t3code/tree/54edf6af83e72fefa86c2977afdd762b9075101c)

Independent project. T3 Code is copyright 2026 T3 Tools Inc. The [upstream MIT notice](LICENSE.t3code.txt) is included. The release ZIP also contains the web build's third-party notices in `dist/third-party-licenses.json`.

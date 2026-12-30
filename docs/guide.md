# Thread Roundup in pictures

These projects, chats and replies are fictional. Click an image to enlarge it.

[![Roundup shows a recording experiment with a nested review and a bookshop with separate cases. The Global Coordinator compares two chats.](hero.png)](hero.png)

The checkout test passed. The microphone test failed. The two chats are checked again here for a follow-up. [Open the widescreen version](social.png).

- [Choose a Global Coordinator](#choose-a-global-coordinator)
- [Copy coordinator prompts and try a briefing](prompts/README.md)
- [Select threads across groups](#select-threads-across-groups)
- [Draft a question with native links](#draft-a-question-with-native-links)
- [Ask in one group](#ask-in-one-group)
- [Review a Group Coordinator warning](#review-a-group-coordinator-warning)
- [Read the counts](#read-the-counts)
- [Filter or search](#filter-or-search)
- [Use selection actions](#use-selection-actions)
- [Focus a branch](#focus-a-branch)
- [Reorder groups](#reorder-groups)
- [Move or reorder threads](#move-or-reorder-threads)
- [Settle or reopen](#settle-or-reopen)
- [Keep popups visible](#keep-popups-visible)
- [Return to the native Threads sidebar](#return-to-the-native-threads-sidebar)

## Choose a Global Coordinator

Enable **Settings → Labs → Thread groups** on the environments you use. In **Roundup**, choose **Set up Global Coordinator**, select an existing project chat and click **Use as Global Coordinator**. The sliders beside its name let you change this client’s choice.

Roundup saves the destination on this device. Give the agent the [Global prompt](prompts/global.md) or set up the [shared project instructions](prompts/project-instructions.md). The [setup guide](prompts/README.md) includes a read-only trial for v0.1.4 users. These prompts are on GitHub and came after the v0.1.4 ZIPs.

[![The picker shows an existing Global Coordinator chat ready to confirm.](setup.png)](setup.png)

## Select threads across groups

Check **Mac upgrade test** in **Recorder app** and **Checkout fix** in **Bookshop website**. At the bottom, look for **2 threads selected across 2 groups** and **Ask about selection**.

[![One recorder chat and one bookshop chat checked, with the count and Ask about selection at the bottom.](outline.png)](outline.png)

Checking a group or parent includes matching chats in folded branches. Earlier checks survive filter changes.

## Draft a question with native links

Choose **Ask about selection**. Once both links reach the Global Coordinator’s composer, the checks clear. You can still edit the question or remove a link.

[![The unsent question includes links to Mac upgrade test and Checkout fix. Both sidebar checks are clear.](selection.png)](selection.png)

Press **Send**. The Global Coordinator reports one charge after two clicks on Pay and the wrong microphone after an upgrade. It recommends closing one issue and repeating the other test. You decide what to settle.

[![The Global Coordinator cites each test and explains how to repeat the microphone check after a fix.](result.png)](result.png)

## Ask in one group

Click **Recorder app** to open its Group Coordinator. The first click can create this chat in the Global Coordinator’s project. The group arrow just folds or expands the list.

An empty coordinator can offer an editable catch-up question. If the agent doesn’t load project instructions, paste the [Group prompt](prompts/group.md) above it. Opening the chat sends nothing.

To ask about shipping the Mac beta, check **Mac upgrade test**, **Build and signing** and **Beta release notes**. Type directly in the Group Coordinator.

[![Three chats in Recorder app are checked. The group draft asks whether the Mac beta can ship.](group-draft.png)](group-draft.png)

Keep Roundup visible. When you press **Send**, T3 adds links to the checked group chats. The checks stay selected until you clear them. Thread links already in the message take precedence. With no checks, T3 adds no links. For a whole-group catch-up, clear the checks and draft links, then ask the agent to look up the group’s current active chats.

Signing passed. The release notes say the mic choice carries over, but the test found otherwise. Here we used **Clear selection** after sending.

[![The sent question links three recorder chats. The answer recommends settling signing and retesting the microphone before announcing the beta.](group.png)](group.png)

## Review a Group Coordinator warning

**Checkout fix** belongs to the bookshop. When Roundup tries to attach checked chats in **Recorder app**, this outside check blocks sending. Uncheck it or use **Clear selection**. **Skip for this message** keeps the checks for later. To ask across groups, choose **Ask about selection**.

[![A warning in the recorder composer says one checked chat is outside the group and offers Clear selection or Skip for this message.](coordinator.png)](coordinator.png)

## Read the counts

In the [main example](hero.png), the gray **7** on **Recording quality** counts the parent plus six descendants. **2 unread** counts **Blind listening test** and **Beta tester feedback**. The listening test also appears in the **1 unread** badge on **Compare noise filters**. It counts only once toward the recorder total. The bookshop’s **Customer reports** brings **Unread** to **3**.

**All work 21** includes 13 recorder chats, four bookshop chats, three bike route chats and one Group Coordinator. The Group Coordinator lives on the recorder group heading. The Global Coordinator has its own row outside the total.

### When all seven are unread

This separate example has eight work chats in **Recorder app**. The **Recording quality** parent and all six descendants are unread. **Mac beta** has been read. Both the group and the branch show **7 unread**.

The Group Coordinator also has an unread reply. Its status appears separately on the group heading, so the **Unread** tab shows **8**.

[![Separate example. The recorder group and expanded branch each show 7 unread. The unread coordinator brings the tab total to 8.](seven-unread.png)](seven-unread.png)

Folding a branch hides its children and leaves the count intact.

[![Separate example after folding. Seven work chats remain unread. Including the Group Coordinator, the tab shows 8.](seven-folded.png)](seven-folded.png)

## Filter or search

In the main example, **Unread** shows three chats across two groups. All three are checked, so **Mark as read** is available. The mic conversation stays open.

[![Unread shows Blind listening test and Beta tester feedback in Recorder app, plus Customer reports in Bookshop website.](filters.png)](filters.png)

Use search to narrow the list. Clear it and return to **All work** for the full list in its saved order.

## Use selection actions

**Mark as read** updates eligible chats immediately. **More** offers actions such as **Mark as unread**, **Pin** or **Unpin**. Right-click a single chat for its regular T3 menu.

[![More offers Mark as unread and Pin for the two selected chats.](actions.png)](actions.png)

## Focus a branch

Click the dot beside a parent or group to see its branch. Use the path above **Recording quality** to return to **Recorder app** or **All work**.

[![The focused Recording quality branch keeps the listening test under its parent and the mic test open on the right.](focus.png)](focus.png)

## Reorder groups

1. Return to the top of **All work** and clear search.
2. Drag a group name over the top or bottom half of another heading. The blue line shows where it will land.
3. Release to move the entire group. Dropping over a chat places the group below all the chats in that group.

Here **Recorder app** will land below **Bookshop website** and above **Bike route planner**. Both checked chats stay checked.

[![A blue insertion line below the last bookshop case marks the drop position for Recorder app.](reorder.png)](reorder.png)

Drag within the pinned or unpinned section. Roundup saves this order on your device. Other devices and **Threads** keep their own order.

## Move or reorder threads

In **All work**, clear search and drag a thread between siblings. Right-click a child for **Show at group level** or **Restore nesting**. Both changes affect this client.

To move a branch to another group, drop it on the group and choose **Draft move in Global Coordinator**. Review the request and linked chats before sending it.

## Settle or reopen

Right-click a group or use its three dots. **Settle group** counts active chats including the active Group Coordinator. Filters and checks do not narrow that action. Review the count before confirming. **Reopen group** in **Settled** acts on the loaded settled chats.

## Keep popups visible

Enable **Settings → General → Notifications → Keep notifications visible until dismissed**. Choose **×** or focus it and press **Enter** to dismiss a popup. **Clear all** dismisses the visible stack. Timed actions can still expire. System notifications keep their own settings.

## Return to the native Threads sidebar

Choose **Threads** to use T3’s standard sidebar. The current chat stays open. Choose **Roundup** to return.

[![The regular Threads sidebar keeps the recorder coordinator open while the other projects show their own chats.](sidebar.png)](sidebar.png)

[Back to setup](../README.md#install-the-preview)

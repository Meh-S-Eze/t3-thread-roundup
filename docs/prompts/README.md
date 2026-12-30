# Coordinator prompts

Roundup opens the right chat and attaches thread links. The prompts tell the agent how to read those chats and turn them into a briefing. Roundup doesn’t install project instructions or grant access to any tools.

**Using either v0.1.4 ZIP?** These prompts were added after the release. Copy them from this page on GitHub. You can keep your installed frontend.

## Choose how to give instructions

| When to use it | What to copy |
| --- | --- |
| Try it in an existing chat, or your provider doesn’t load project instructions | Paste the [Global prompt](global.md) into the chat you chose as Global. Paste the [Group prompt](group.md) into each coordinator you open from a group heading. |
| Give all coordinators in one project shared rules | Copy the [project template](project-instructions.md) and fill in the three IDs once. |

Open a file and copy its full text using **Raw** on GitHub. With a chat prompt, clear unrelated checks and review the draft first. Send the prompt by itself or put it above your question. Repeat if your provider loses that context.

## Set up one home for coordinators

1. Use a dedicated T3 project if possible. In [Roundup setup](../guide.md#choose-a-global-coordinator), choose one existing project chat as Global. Pick the same chat on each device. Keep work in the projects where it happens.
2. For shared rules, ask the chosen chat “What are your current environment, project and thread IDs? Check T3 metadata. Read only.” Verify the host, project and chat against your picker choice. The agent may not see the device’s saved choice. If it can’t verify the IDs, use the chat prompts and confirm the role yourself.
3. Put the IDs in a private copy of the template. Merge it into the coordinator project’s instructions, such as `AGENTS.md` for providers that load it. Preserve existing rules. Keep local IDs out of public commits. Check that the provider loaded the instructions before relying on them.

Click a **group name** to open its Group Coordinator. The first click can create a chat in Global’s environment and project using its model, runtime mode and interaction mode. The same native group ID reuses that chat across work projects. Equal titles can belong to different groups. Ungrouped chats don’t automatically become Global.

To check either role, ask “Which coordinator are you, and how did you verify that? Don’t open any work chats.” Check the host and project. For Group, verify its current group ID too. If you change Global, update your private settings and check these identities again.

## Try a read-only briefing

Use existing coordinators for this trial. Sending records your question in the coordinator chat. The work chats should stay unchanged.

1. **Compare two chats.** Check one in each of two groups and choose **Ask about selection**. Opening Global directly won’t attach checks. Existing draft links stay, so keep just the two you want. The checks clear once the links are added. Ask “Which of these needs a decision from me? Read only.” Expect evidence from those two chats.
2. **Narrow a group.** Keep Roundup visible. Check one chat in a group and open that group’s coordinator. Ask “What changed here? Read only.” With no manual thread links, **Send** attaches that chat. Checks persist. A manual thread link takes precedence over the checks.
3. **Clear and compare.** Choose **Clear selection** and remove any draft links. Ask “What did you mean by that?” The agent can answer from this conversation. Then ask “Catch me up on this whole group. Read only.” Expect a fresh check of active members, including work in other projects. An empty Group Coordinator offers an editable starter for this. Nothing sends until you submit it.
4. **Check the limits.** Ask “Which chats could you verify?” If a tool or machine is missing, expect the agent to identify the gap and ask for an excerpt. A link alone supplies no transcript.

Live reviews need T3 tools for listing and reading threads. Where available, these include `t3_thread_list`, `t3_thread_read` and `t3_environment_links` for linked machines. The agent should make changes only on explicit request and check the result with T3.

[Back to installation](../../README.md#install-the-preview) · [Picture guide](../guide.md)

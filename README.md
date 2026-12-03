# SaveSlot for OpenCode

English · [简体中文](README.zh-CN.md)

Connects OpenCode to [SaveSlot](https://saveslot.ai): the user's long-term record of spending, workouts, budgets, progress and anything else they track, shared by every agent they use, each value with its sources and history. What you record from OpenCode, Claude, ChatGPT or any other connected agent, the next one can answer from.

This is a community plugin made by Fluxvita Corporation, the makers of SaveSlot. It is not made or endorsed by the OpenCode project.

When OpenCode loads the [plugin](https://opencode.ai/docs/plugins/), it adds two things:

- the SaveSlot MCP server (`https://api.saveslot.ai/mcp`), signed in with OAuth: no API key to copy;
- a `saveslot` skill that tells OpenCode when SaveSlot fits, when to read, and when to record.

## Install

Add the plugin to `~/.config/opencode/opencode.json` (or `opencode.json` in a project):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["github:fluxvita/saveslot-opencode-plugin"]
}
```

OpenCode installs the plugin from GitHub with its package manager the next time it starts. The `plugin` key is the one OpenCode 1.19 loads this plugin from.

Then run `opencode mcp auth saveslot`, or run `/mcps` in OpenCode and select `saveslot`. A browser page opens: sign in to SaveSlot (or create a free account) and choose what OpenCode may do. Try "what did I spend on food this month?".

## Sign in with a token instead

Where no browser can open (a server, CI), issue a token with the [SaveSlot command line](https://www.npmjs.com/package/@fluxvita/saveslot) and give it to OpenCode in the environment. A `saveslot` server you configure yourself takes the place of the plugin's:

```sh
npx -y @fluxvita/saveslot@latest login --profile cloud
npx -y @fluxvita/saveslot@latest connect http --profile cloud --name "OpenCode"
```

Set `SAVESLOT_TOKEN` to the token it prints, and configure:

```json
{
  "plugin": ["github:fluxvita/saveslot-opencode-plugin"],
  "mcp": {
    "saveslot": {
      "type": "remote",
      "url": "https://api.saveslot.ai/mcp",
      "oauth": false,
      "headers": { "Authorization": "Bearer {env:SAVESLOT_TOKEN}" }
    }
  }
}
```

## What OpenCode does with it

- **Reads** your records when you ask about your own numbers, progress or past, or want a plan or summary built on them.
- **Records** what you ask it to record or correct. When you mention a new fact that fits one of your tables, it records it without asking first and says in one line what it recorded, so you can have it changed or undone.
- **In group chats** and anywhere else other people can read the replies, it uses SaveSlot only when you ask for it there.
- **Never records** what you only ask about, suppose or chat about, or what it inferred and you did not say.
- **Does not delete in bulk.** Asked to delete everything, it says so and points you to https://app.saveslot.ai.

You can see and revoke the connection on the Agents page at https://app.saveslot.ai.

## Remove

Take the entry out of `plugin`, and run `opencode mcp logout saveslot` to remove the sign-in.

## Troubleshooting

- **No SaveSlot tools.** Run `opencode mcp list`: `saveslot` should be listed. If it needs authentication, run `opencode mcp auth saveslot`.
- **Calls fail with an authorization error.** The connection was revoked or expired. Run `opencode mcp auth saveslot` again.
- **The sign-in page does not open.** Sign in on a machine with a browser, or use a token as above.

## Privacy

The plugin holds no data and sends nothing by itself. OpenCode calls the SaveSlot server only when it uses a SaveSlot tool, with the token from your sign-in. See https://saveslot.ai/privacy.

## Contributing

See [DEVELOPMENT.md](DEVELOPMENT.md) for working on the plugin and running its checks, and [CONTRIBUTING](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.md) for how pull requests are made and reviewed.

## Support

support@saveslot.ai

## License

Apache-2.0

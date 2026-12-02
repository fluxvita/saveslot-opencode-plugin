# Developing the plugin

English · [简体中文](DEVELOPMENT.zh-CN.md)

How the plugin is put together, how to try a change in OpenCode, and the checks a pull request must pass. To install and use it, see the [README](README.md). How pull requests are made and reviewed is in [CONTRIBUTING](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.md): Conventional Commit titles, `git commit -s` on every commit, no AI attribution, squash merges.

## What is in it

| File | What it does |
| --- | --- |
| `package.json` | Declares the `./server` entry OpenCode loads. No dependencies: the plugin is loaded as it is. |
| `server.js` | The plugin: a `config` hook that adds the hosted SaveSlot MCP server (OAuth, discovered from the server's 401; no key or secret) and this package's `skills/` folder. A `saveslot` server the user configured is left as it is. |
| `skills/saveslot/SKILL.md` | When SaveSlot fits, when to read, when to offer to record, and how to connect. |

## Checks

Node 24 (`.nvmrc`) and pnpm (`packageManager` in `package.json`).

```sh
pnpm check
```

`pnpm test` loads `server.js` and checks the config it adds, the skill's wording and the CHANGELOG version. CI also checks the pull request title (`pnpm title "<title>"`), the sign-offs (`pnpm dco`) and scans for secrets.

## Trying a change in OpenCode

Point the config at your working copy:

```json
{ "plugin": ["file:///absolute/path/to/saveslot-opencode-plugin"] }
```

Then `opencode mcp list` shows `saveslot`, and `opencode mcp auth saveslot` signs in. Use a test account, never your own data.

## Releasing

Users load the plugin from `main`, so a merge to `main` is a release. A change users should receive bumps `version` in `package.json` and adds its entry to `CHANGELOG.md`, in the same pull request.

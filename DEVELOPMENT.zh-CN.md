# 开发说明

[English](DEVELOPMENT.md) · 简体中文

插件怎么组成、怎么在 OpenCode 里试改动、拉取请求要过哪些检查。安装和使用见 [README](README.zh-CN.md)。拉取请求怎么提、怎么审见[参与贡献](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.zh-CN.md)：标题用 conventional commits，每个提交 `git commit -s`，不加 AI 署名，squash 合并。

## 组成

| 文件 | 作用 |
| --- | --- |
| `package.json` | 声明 OpenCode 加载的 `./server` 入口。没有依赖：插件原样加载。 |
| `server.js` | 插件本体：一个 `config` 钩子，加上托管的 SaveSlot MCP 服务（OAuth，从服务器的 401 自动发现；没有密钥）和本包的 `skills/` 目录。用户自己配了 `saveslot` 服务时不动它。 |
| `skills/saveslot/SKILL.md` | 什么时候适合用 SaveSlot、什么时候查、什么时候先问再记，以及怎么接上。 |

## 检查

Node 24（`.nvmrc`）和 pnpm（`package.json` 的 `packageManager`）。

```sh
pnpm check
```

`pnpm test` 加载 `server.js`，检查它加的配置、技能措辞和 CHANGELOG 版本。CI 还会检查拉取请求标题（`pnpm title "<标题>"`）、签名（`pnpm dco`），并扫描密钥。

## 在 OpenCode 里试改动

配置里指向工作副本：

```json
{ "plugin": ["file:///absolute/path/to/saveslot-opencode-plugin"] }
```

然后 `opencode mcp list` 里能看到 `saveslot`，`opencode mcp auth saveslot` 登录。用测试账号，别用自己的数据。

## 发布

用户从 `main` 加载插件，合并到 `main` 就是发布。要发给用户的改动，在同一个拉取请求里改 `package.json` 的 `version`，并在 `CHANGELOG.md` 加一条。

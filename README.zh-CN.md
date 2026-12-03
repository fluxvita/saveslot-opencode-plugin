# SaveSlot for OpenCode

[English](README.md) · 简体中文

把 OpenCode 接到 [SaveSlot](https://saveslot.ai)：你长期记下的开销、运动、预算、进度和其他在跟踪的事，所有 Agent 共用一份，每个值都带来源和历史。在 OpenCode、Claude、ChatGPT 或其他已连接的 Agent 里记下的，下一个都能接着回答。

这是 SaveSlot 的出品方 FluxVita Corporation 做的社区插件，不是 OpenCode 项目 官方出品，也未经其认可。

OpenCode 加载这个[插件](https://opencode.ai/docs/plugins/)后，会多两样东西：

- SaveSlot MCP 服务（`https://api.saveslot.ai/mcp`），用 OAuth 登录，不用复制 API 密钥；
- `saveslot` 技能：告诉 OpenCode 什么时候适合用 SaveSlot、什么时候查、什么时候先问再记。

## 安装

在 `~/.config/opencode/opencode.json`（或项目里的 `opencode.json`） 里加上插件：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["github:fluxvita/saveslot-opencode-plugin"]
}
```

OpenCode 下次启动时用包管理器从 GitHub 装上插件。OpenCode 1.19 从 `plugin` 这个键加载本插件。

然后运行 `opencode mcp auth saveslot`，或在 OpenCode 里运行 `/mcps` 选 `saveslot`。浏览器会打开登录页：登录 SaveSlot（没有账号可以免费注册），选好允许 OpenCode 做什么。试试问「这个月吃饭花了多少钱？」。

## 改用令牌登录

开不了浏览器的地方（服务器、CI），用 [SaveSlot 命令行](https://www.npmjs.com/package/@fluxvita/saveslot)签发令牌，通过环境变量交给 OpenCode。你自己配置的 `saveslot` 服务会顶替插件里的那个：

```sh
npx -y @fluxvita/saveslot@latest login --profile cloud
npx -y @fluxvita/saveslot@latest connect http --profile cloud --name "OpenCode"
```

把它打印的令牌设为环境变量 `SAVESLOT_TOKEN`，再这样配置：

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

## OpenCode 会怎么用

- **查**：你问自己的数字、进度、过去的事，或要一份基于自己数据的计划、总结时，它会读你的记录。
- **记**：你让它记或改的，它照做。你顺口提到一条属于已有表的新数据时，它不先问，直接记下，并用一句话告诉你记了什么，你可以让它改或撤销。
- **群聊**：在群聊等别人也能看到回复的地方，只有你在那里要求时它才用 SaveSlot。
- **不记**：你只是问问、假设、闲聊的，或它自己推断而你没说的，都不记。
- **不批量删除**：让它全部删掉时，它会说明做不到，并指给你 https://app.saveslot.ai。

在 https://app.saveslot.ai 的 Agents 页面可以查看和撤销这个连接。

## 卸载

把这一项从 `plugin` 里删掉，再运行 `opencode mcp logout saveslot` 清掉登录。

## 常见问题

- **没有 SaveSlot 工具**：运行 `opencode mcp list`，应该有 `saveslot`。显示需要认证时，运行 `opencode mcp auth saveslot`。
- **调用报授权错误**：连接被撤销或过期了，再运行一次 `opencode mcp auth saveslot`。
- **登录页打不开**：在有浏览器的机器上登录，或按上面改用令牌。

## 隐私

插件本身不存数据，也不会自己往外发任何东西。只有 OpenCode 用到 SaveSlot 工具时，才会带着你登录得到的令牌调用 SaveSlot 服务。见 https://saveslot.ai/privacy。

## 参与贡献

开发和检查见 [DEVELOPMENT.zh-CN.md](DEVELOPMENT.zh-CN.md)，拉取请求怎么提、怎么审见[参与贡献](https://github.com/fluxvita/.github/blob/main/CONTRIBUTING.zh-CN.md)。

## 支持

support@saveslot.ai

## 许可证

Apache-2.0

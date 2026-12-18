# ![Tuning Fork — One standard. Every project.](../assets/banner.svg)

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · **简体中文**

Tuning Fork 是一项面向编程智能体的技能。它帮助智能体说明每次改动对应哪项需求、哪些测试验证了结果，并根据出错可能造成的影响决定检查范围。

## 安装到项目中

[网站和演示](https://gagooganyan.github.io/tuning-fork/) · [对比实验](results.md)

使用 Codex 时，请先检查是否已有副本，然后在项目根目录运行以下命令。

```sh
npx skills@1.11.0 add gagooganyan/tuning-fork --skill tuning-fork --agent codex --copy
```

命令中的版本号指的是第三方 [Skills CLI](https://skills.sh/docs/faq)。它会从 GitHub 下载最新版技能并写入 `skills-lock.json`。请新建 Codex 会话，尝试下方的示例。

### 另一种方式 · 从发布包安装

1. 下载并解压 [v0.1.0 版本](https://github.com/gagooganyan/tuning-fork/releases/tag/v0.1.0)，在解压后的根目录打开终端。
2. 安装脚本需要 Node.js 24.2 或更高版本，无需安装 npm 依赖包。将 `../my-project` 替换为现有项目的仓库根目录路径。
3. 第一条命令会预览 Codex 的安装计划。确认目标路径后，再运行第二条命令。

```sh
node scripts/install.mjs --agent codex --target ../my-project --dry-run
node scripts/install.mjs --agent codex --target ../my-project
```

如需使用其他智能体，请将 `codex` 替换为 `claude`、`copilot`、`cursor`、`gemini` 或 `opencode`。[智能体指南](agents.md)列出了各智能体查找技能的目录和调用方式。

**手动安装到 Codex。** 将整个 `skills/tuning-fork` 文件夹复制到项目的 `.agents/skills/` 目录下，确保主文件位于 `.agents/skills/tuning-fork/SKILL.md`。

**更新。** 安装脚本 `scripts/install.mjs` 不会覆盖本地修改过的文件。如果文件内容不同，请先比较版本再更新。

## 第一次使用

在 Codex 中打开项目并新建对话。各智能体共用的[技能说明](../skills/tuning-fork/SKILL.md)以英文编写。你可以在请求中指定回复语言。

> 请使用 `$tuning-fork`，用简体中文回答。商品列表翻到第二页时，价格筛选条件会丢失。请先写一个测试复现问题，再修复它，并确认其他筛选条件仍然有效。说明哪些测试已经通过，哪些情况还有待验证。

## 按风险选择检查范围

| 级别 | 示例 | 检查重点 |
|---|---|---|
| **Basic** | 修改按钮文字 | 文案是否正确，按钮在界面上能否正常显示 |
| **Professional** | 翻页时保留商品筛选条件 | 从界面到 API 的完整流程、回归风险和回滚方案 |
| **Critical** | 更改访问权限 | 哪些用户应获准访问，哪些用户应被拒绝，上线前需要哪些独立审查 |

这项技能为智能体提供工作指引。安装后不会自动启动审计、阻止合并或授予部署权限。需要强制执行的检查，请在仓库和持续集成系统中配置。

[许可证](../LICENSE)
